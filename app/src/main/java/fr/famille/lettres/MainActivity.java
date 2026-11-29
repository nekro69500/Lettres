package fr.famille.lettres;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

/** Lettres : le jeu (fichier assets/index.html) affiché en plein écran. */
public class MainActivity extends Activity {
    private static final String HOTE = "appassets.androidplatform.net";
    private WebView web;
    private String codeEnAttente = null;
    private TextToSpeech voix;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        lireIntent(getIntent());
        voix = new TextToSpeech(this, s -> { if (s == TextToSpeech.SUCCESS) voix.setLanguage(java.util.Locale.FRENCH); });

        final WebViewAssetLoader chargeur = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // sauvegarde des parties
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);                    // la taille se règle dans le jeu
        web.addJavascriptInterface(new Pont(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return chargeur.shouldInterceptRequest(r.getUrl());
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOTE.equals(u.getHost())) return false;
                ouvrirDehors(u.toString());  // liens externes (dictionnaire) : navigateur
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("https://" + HOTE + "/assets/index.html");
    }

    /** Au retour dans l'appli (ex. après avoir copié un coup dans WhatsApp), le jeu regarde le presse-papiers. */
    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus && web != null) {
            web.evaluateJavascript("window.verifierPressePapiers && window.verifierPressePapiers()", null);
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        lireIntent(intent);
        if (codeEnAttente != null && web != null) {
            String js = "window.recevoirCode && window.recevoirCode(" + JSONObject.quote(codeEnAttente) + ")";
            codeEnAttente = null;
            web.evaluateJavascript(js, null);
        }
    }

    private void lireIntent(Intent i) {
        if (i != null && Intent.ACTION_SEND.equals(i.getAction())) {
            String t = i.getStringExtra(Intent.EXTRA_TEXT);
            if (t != null && t.contains("LTR1:")) codeEnAttente = t;
        }
    }

    private void ouvrirDehors(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("(window.retour && window.retour()) ? 'oui' : 'non'", v -> {
            if (v == null || !v.contains("oui")) MainActivity.super.onBackPressed();
        });
    }

    /** Fonctions appelées depuis le jeu (window.Android). */
    private class Pont {
        @JavascriptInterface
        public void partager(final String texte) {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_TEXT, texte);
                startActivity(Intent.createChooser(i, "Envoyer mon coup avec…"));
            });
        }
        @JavascriptInterface
        public void copier(final String texte) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                cm.setPrimaryClip(ClipData.newPlainText("Lettres", texte));
            });
        }
        @JavascriptInterface
        public String lirePressePapiers() {
            try {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm.hasPrimaryClip() && cm.getPrimaryClip().getItemCount() > 0) {
                    CharSequence t = cm.getPrimaryClip().getItemAt(0).coerceToText(MainActivity.this);
                    return t == null ? "" : t.toString();
                }
            } catch (Exception ignored) { }
            return "";
        }
        @JavascriptInterface
        public void lire(final String texte) {
            if (voix != null) { voix.setSpeechRate(0.9f); voix.speak(texte, TextToSpeech.QUEUE_FLUSH, null, "lettres"); }
        }
        @JavascriptInterface
        public void ouvrir(final String url) { runOnUiThread(() -> ouvrirDehors(url)); }
        /** Suivre une partie à distance pour prévenir quand l'amie a joué. */
        @JavascriptInterface
        public void suivrePartie(String url, String code, int moi, String amie, int nb, int actif) {
            Coups.suivre(MainActivity.this, url, code, moi, amie, nb, actif == 1);
        }
        @JavascriptInterface
        public void oublierPartie(String code) { Coups.oublier(MainActivity.this, code); }
        @JavascriptInterface
        public void demanderNotifications() {
            if (android.os.Build.VERSION.SDK_INT >= 33 &&
                checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, 7));
            }
        }
        @JavascriptInterface
        public String codeRecu() {
            String c = codeEnAttente;
            codeEnAttente = null;
            return c == null ? "" : c;
        }
    }
}
