/***************************************
 * Hikidas FontSize Changer (Alpha Version)
 *
 * Copyright (c) 2012 HIKIDAS Co.,Ltd
 *
 * 2012-01-31
 * Revision: 1
***************************************/
//--------------------------------------
// 使用方
// <head>～</head>内で、当スクリプトを呼び出す。
//
// 事前に「$.hkds_chg_fsz」を設定すればカスタマイズも可
// 設定例）
//	$.hkds_chg_fsz = {
//		fpx_b : '15px',			// 大の場合のサイズ
//		fpx_s : '12px'			// 小の場合のサイズ
//	};
//--------------------------------------
// ※jQueryとjQuery.cookieが必要。
//--------------------------------------
//======================================
// 切替ボタン
// フォントサイズを指定して、
// ページを再読み込みする（キャッシュから）
//--------------------------------------
// 使用例
// onclick="$.chg_fsz('B');"
//
// 以下を指定することで、ボタンの有効／無効状態も切り替わる
// data-hikidas="chg_fsz_btn" data-fsz="B"
// data-hikidas="chg_fsz_btn" data-fsz="M"
// data-hikidas="chg_fsz_btn" data-fsz="S"
//--------------------------------------
// 引数（fsz）
//	大の場合：'B'
//	中の場合：''
//	小の場合：'S'
//======================================
(function($) {
	//==================================
	// 切替用ファンクション
	//==================================
	$.chg_fsz = function (fsz){
		$.cookie('_fsz_',fsz);	// クッキーに保存
		location.reload(false);	// ページ再読み込み（キャッシュから）
		return false;
	};
	//==================================
	// デフォルト設定
	//==================================
	$.chg_fsz.opt = $.extend({
		default_fsz : 'M',
		fpx_b : '16px',			// 大の場合のサイズ（デフォルト）
		fpx_m : '',				// 中の場合のサイズ（デフォルト）
		fpx_s : '11px'			// 小の場合のサイズ（デフォルト）
	}, $.hkds_chg_fsz || {});
	//==================================
	// 初期処理
	//==================================
	// クッキーから読み出す
	$.chg_fsz.fsz = $.cookie('_fsz_') || $.chg_fsz.opt.default_fsz;
	// 大きさの判定
	var fpx = '';
	if ($.chg_fsz.fsz == 'B') {
		fpx = $.chg_fsz.opt.fpx_b;
	} else if ($.chg_fsz.fsz == 'M') {
		fpx = $.chg_fsz.opt.fpx_m;
	} else if ($.chg_fsz.fsz == 'S') {
		fpx = $.chg_fsz.opt.fpx_s;
	}
	// フォントサイズの切替（styleタグ書き出し）
	if (fpx) {
		document.write('<style type="text/css">\nbody { font-size:'+fpx+'!important; }\n</style>');
	}
	// ボタンの有効／無効状態を切り替える
	$(function() {
		$("[data-hikidas='chg_fsz_btn']").each(function(){
			var myfsz = $(this).attr('data-fsz');
			if (myfsz == $.chg_fsz.fsz) {
				$(this).attr('disabled','disabled');
			} else {
				$(this).removeAttr('disabled');
			}
		});
	});
})(jQuery);
