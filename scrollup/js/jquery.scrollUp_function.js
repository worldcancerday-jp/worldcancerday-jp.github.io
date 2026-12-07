
/*!
関数の設定
 */
$(function () {
$.scrollUp(
 {
scrollName: 'scrollUp',
topDistance: '150', // トップからどれだけの高さで表示させるか(px)
topSpeed: 1000, // トップへ戻るスピード (ms)
animation: 'fade', // Fade, slide, noneの中から選択
animationInSpeed: 40, // ボタンが現れるスピード (ms)
animationOutSpeed: 200, // ボタンが消えるスピード (ms)
scrollText: 'トップへ', // テキスト表示させるときの文字
scrollImg: true, // イメージを表示させるときはtrueにします
activeOverlay: false // トップからの距離を指定した色の線で表示してくれます。
}

);
});