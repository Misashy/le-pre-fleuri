package fr.prefleuri;

import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.HashMap;

// Le Pré Fleuri en appli Android : un WebView plein écran qui sert les fichiers du jeu
// embarqués (assets/www) sous une adresse https locale. La sauvegarde reste dans le téléphone (localStorage).
public class MainActivity extends Activity {
  static final String HOST = "appassets.androidplatform.net";
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    requestWindowFeature(Window.FEATURE_NO_TITLE);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
    // V63 : dessiner aussi sous l'encoche de la caméra (sinon une bande noire en paysage)
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams lp = getWindow().getAttributes();
      lp.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30
        ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
        : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(lp);
    }
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(0x74, 0xac, 0x3d));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setTextZoom(100);
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return serve(r); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        return !HOST.equals(r.getUrl().getHost());
      }
    });
    setContentView(web);
    immersive();
    if (b != null) web.restoreState(b); else web.loadUrl("https://" + HOST + "/index.html");
  }

  WebResourceResponse serve(WebResourceRequest r) {
    if (!HOST.equals(r.getUrl().getHost())) return null;
    String path = r.getUrl().getPath();
    if (path == null || path.length() < 2) path = "/index.html";
    if (path.equals("/sw.js") || path.startsWith("/api/")) return missing(); // pas de service worker ni d'API en ligne dans l'appli
    try {
      InputStream in = getAssets().open("www" + path);
      String type = mime(path);
      String charset = "utf-8";
      if (type.startsWith("image") || type.startsWith("audio") || type.startsWith("application/octet")) charset = "binary";
      WebResourceResponse res = new WebResourceResponse(type, charset, in);
      HashMap<String, String> h = new HashMap<String, String>();
      h.put("Access-Control-Allow-Origin", "*");
      h.put("Cache-Control", "no-cache");
      res.setResponseHeaders(h);
      return res;
    } catch (Exception e) { return missing(); }
  }

  WebResourceResponse missing() {
    WebResourceResponse res = new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
    res.setStatusCodeAndReasonPhrase(404, "Not Found");
    return res;
  }

  static String mime(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "text/javascript";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".webp")) return "image/webp";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
    if (p.endsWith(".mp3")) return "audio/mpeg";
    if (p.endsWith(".ogg")) return "audio/ogg";
    return "application/octet-stream";
  }

  void immersive() {
    web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
      | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
  }

  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  @Override protected void onPause() { super.onPause(); web.evaluateJavascript("try{save()}catch(e){}", null); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }

  // Retour : ferme d'abord une fenêtre ouverte du jeu, sinon quitte.
  @Override public void onBackPressed() {
    web.evaluateJavascript("(function(){var m=document.getElementById('modal');if(m&&m.open){m.close();return 1}var p=document.querySelector(':popover-open');if(p){p.hidePopover();return 1}return 0})()",
      new android.webkit.ValueCallback<String>() { public void onReceiveValue(String v) { if (!"1".equals(v)) finish(); } });
  }
}
