/*======================================
要素の高さを行単位で揃える
----------------------------------------
▼仕様
要素の高さを、行単位（TOP位置が同じ要素）で、
その中の最大の高さにあわせる。

同じ行に含まれる要素は連続していることが前提。

パラメータ「minHeight」指定時は、
高さが指定値より小さい行は、その高さに変更する。

TOP位置座標を小数で返すブラウザの場合、
座標の差が1未満のものを同じ座標とみなす。
----------------------------------------
2015-08-05	Rev.3	絶対座標での判定に変更
2014-08-26	Rev.2
2013-09-08	Rev.1
----------------------------------------
Copyright (c) 2013- HIKIDAS Co.,Ltd
======================================*/

/*======================================
hkdsAdjustHeight	：設定関数
========================================
※jQuery1.7以降
※imagesLoadedが必要。
https://github.com/desandro/imagesloaded
----------------------------------------
▼パラメータ
selector	セレクタ
minHeight	（省略可）高さの最小制限
----------------------------------------
▼使用例
--------
<script src="js/imagesloaded.pkgd.min.js"></script>
<script src="js/hkds_adjust_height.js"></script>
<script>
hkdsAdjustHeight('.hogehoge li');
</script>
****************************************
adjustHeight		：jQueryプラグイン
----------------------------------------
▼パラメータ
minHeight	（省略可）高さの最小制限
----------------------------------------
▼使用例
--------
▽jQuery1.7以降
$(window).on("load resize", function(){
	$('.hogehoge').adjustHeight();
});
--------
▽古いjQuery
$(window).bind("load resize", function(){
	$('.hogehoge').adjustHeight();
});
======================================*/
(function($) {
	$.fn.adjustHeight = function(minHeight) {
		var top = -1;					// 行のTOP位置座標（行内先頭要素の座標）
		var maxHeight = 0;				// 行内の最大の高さ
		var rowGroup = new Array();		// 行内の要素の配列
		var lastIdx = this.length - 1;	// 全体の最終要素のINDEX
		this.each(function(i){
			// 要素の位置を取得
			var offset = $(this).offset();
			//console.log('adjustHeight('+i+'):'+offset.top);	// デバッグ用
			// 同一行内であれば、行内の要素の配列と（必要に応じて）最大の高さを更新
			if (Math.abs(top - offset.top) < 1) {
				rowGroup.push(this);
				if ($(this).height() > maxHeight) {
					maxHeight = $(this).height();
				}
			}
			// それまでとTOP位置が異なる要素、もしくは、全体の最終要素の場合、
			// 行が終わったので、高さ調整等の処理を実行する。
			if(Math.abs(top - offset.top) >= 1 || i == lastIdx) {
				// 高さの最小制限指定時、必要に応じて高さの値を変更
				if (typeof minHeight !== 'undefined' && maxHeight < minHeight) {
					maxHeight = minHeight;
				}
				// それまでの行内の要素の高さを全て変更
				jQuery.each(rowGroup,function(){
					$(this).height(maxHeight);
				});
				// 新しい行の処理を始める準備
				// （位置が変化している可能性があるので位置は再取得する）
				offset = $(this).offset();
				top = offset.top;
				maxHeight = $(this).height();
				rowGroup = new Array();
				rowGroup.push(this);
			}
		});
	}
	//=====================================
	function hkdsAdjustHeight(selector,minHeight) {
		var	loaded_img = false;
		var	loaded_win = false;
		imagesLoaded(selector, function(){
			loaded_img = true;
			if (loaded_win) {
				$(selector).adjustHeight(minHeight);
			}
		});
		$(window).on("load", function(){
			loaded_win = true;
			if (loaded_img) {
				$(selector).adjustHeight(minHeight);
			}
		});
		$(window).on("resize", function(){
			$(selector).css('height','');
			$(selector).adjustHeight(minHeight);
		});
	}
})(jQuery);
