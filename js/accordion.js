
/***
イベント発生時に表示／非表示
***/



$(function() {
	$('dl.accordion>dd').hide();
	$('dl.accordion>dt.opened').nextUntil('dl.accordion>dt').show('normal');
	$('dl.accordion>dt').click(function(e) {
		$(this).toggleClass('opened');
		$(this).nextUntil('dl.accordion>dt').toggle('normal');
	});
});

function openAllAccordion() {
	$('dl.accordion>dt').addClass('opened');
	$('dl.accordion>dd').show('normal');
}

function closeAllAccordion() {
	$('dl.accordion>dt').removeClass('opened');
	$('dl.accordion>dd').hide('normal');
}

/***
アコーディオンで開くのをひとつだけにしたいという場合


$(function() {
	$('dl.accordion>dd').hide();
	$('dl.accordion>dt.opened').nextUntil('dl.accordion>dt').show('slow');
	$('dl.accordion>dt').click(function(e) {
		$('dl.accordion>dd').hide();
		$('dl.accordion>dt').removeClass('opened');
		$(this).toggleClass('opened');
		$(this).nextUntil('dl.accordion>dt').toggle('slow');
	});
});

***/

/***
アコーディオンで開くのをひとつだけにしたいという場合
かつ、全て閉じる場合も対応

$(function() {
	$('dl.accordion>dd').hide();
	$('dl.accordion>dt.opened').nextUntil('dl.accordion>dt').show('slow');
	$('dl.accordion>dt').click(function(e) {
		$('dl.accordion>dt').not(this).removeClass('opened');
		$(this).toggleClass('opened');
		$('dl.accordion>dt').not(this).nextUntil('dl.accordion>dt').hide('slow');
		$(this).nextUntil('dl.accordion>dt').toggle('slow');
	});
});

***/