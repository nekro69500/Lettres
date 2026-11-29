package fr.famille.lettres;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import androidx.annotation.NonNull;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.util.Iterator;
import java.util.concurrent.TimeUnit;

/** Vérifie en arrière-plan (environ toutes les 15 minutes) si l'amie a joué, et prévient par une notification. */
public class Coups extends Worker {
    private static final String PREFS = "parties", CLE = "suivies", CANAL = "coups", TRAVAIL = "verif-coups";

    public Coups(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }

    static synchronized JSONObject lire(Context c) {
        try { return new JSONObject(c.getSharedPreferences(PREFS, 0).getString(CLE, "{}")); }
        catch (Exception e) { return new JSONObject(); }
    }
    static synchronized void ecrire(Context c, JSONObject o) {
        c.getSharedPreferences(PREFS, 0).edit().putString(CLE, o.toString()).apply();
    }

    static void suivre(Context c, String url, String code, int moi, String amie, int nb, boolean actif) {
        try {
            JSONObject o = lire(c);
            JSONObject p = o.optJSONObject(code);
            if (p == null) p = new JSONObject();
            p.put("url", url); p.put("moi", moi); p.put("amie", amie); p.put("actif", actif);
            p.put("nb", Math.max(nb, p.optInt("nb", 0)));
            o.put(code, p);
            ecrire(c, o);
            planifier(c);
        } catch (Exception ignored) { }
    }

    static void oublier(Context c, String code) {
        JSONObject o = lire(c); o.remove(code); ecrire(c, o);
    }

    static void planifier(Context c) {
        PeriodicWorkRequest r = new PeriodicWorkRequest.Builder(Coups.class, 15, TimeUnit.MINUTES)
                .setConstraints(new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
                .build();
        WorkManager.getInstance(c).enqueueUniquePeriodicWork(TRAVAIL, ExistingPeriodicWorkPolicy.KEEP, r);
    }

    @NonNull
    @Override
    public Result doWork() {
        Context c = getApplicationContext();
        JSONObject o = lire(c);
        boolean change = false;
        Iterator<String> it = o.keys();
        while (it.hasNext()) {
            String code = it.next();
            try {
                JSONObject p = o.getJSONObject(code);
                JSONObject r = telecharger(p.getString("url") + "/parties/" + URLEncoder.encode(code, "UTF-8") + ".json");
                if (r == null) continue;
                int nb = r.optInt("nb", 0), dernier = r.optInt("dernier", -1), moi = p.optInt("moi", 0);
                if (nb > p.optInt("nb", 0)) {
                    p.put("nb", nb); change = true;
                    String amie = p.optString("amie", "Votre amie");
                    org.json.JSONArray noms = r.optJSONArray("noms");
                    if (noms != null && dernier >= 0 && dernier < noms.length() && !"?".equals(noms.optString(dernier))) amie = noms.optString(dernier);
                    // à 3 ou 4, on ne prévient que quand c'est vraiment son tour
                    boolean aMoi = r.has("tour") ? (r.optInt("tour", -1) == moi || r.optInt("tour", 0) == -1) : dernier != moi;
                    if (dernier != moi && aMoi && p.optBoolean("actif", true)) prevenir(c, code, amie);
                }
            } catch (Exception ignored) { }
        }
        if (change) ecrire(c, o);
        return Result.success();
    }

    private static JSONObject telecharger(String adresse) {
        HttpURLConnection h = null;
        try {
            h = (HttpURLConnection) new URL(adresse).openConnection();
            h.setConnectTimeout(10000); h.setReadTimeout(10000);
            if (h.getResponseCode() != 200) return null;
            InputStream in = h.getInputStream();
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] t = new byte[8192]; int n;
            while ((n = in.read(t)) > 0) b.write(t, 0, n);
            String s = b.toString("UTF-8").trim();
            return s.equals("null") ? null : new JSONObject(s);
        } catch (Exception e) { return null; }
        finally { if (h != null) h.disconnect(); }
    }

    private static void prevenir(Context c, String code, String amie) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(CANAL, "Coups de mes amies", NotificationManager.IMPORTANCE_DEFAULT));
        }
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) return;
        Intent ouvrir = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, code.hashCode(), ouvrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        android.app.Notification.Builder n = Build.VERSION.SDK_INT >= 26 ? new android.app.Notification.Builder(c, CANAL) : new android.app.Notification.Builder(c);
        n.setSmallIcon(R.drawable.ic_notif)
         .setContentTitle("💌 " + amie + " a joué !")
         .setContentText("C'est à vous de jouer dans Lettres.")
         .setContentIntent(pi)
         .setAutoCancel(true);
        nm.notify(code.hashCode(), n.build());
    }
}
