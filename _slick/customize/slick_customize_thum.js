// --------------------------------
// 参考
// https://stand-4u.com/javascript/slick.html
// --------------------------------
// css  .d_slick_thum
//

$('.slick').slick({
   asNavFor:'.thumbnail',
   arrows: false,
   slidesToShow:1,
	autoplay:true,
 });

 $('.thumbnail').slick({
   asNavFor:'.slick',
   focusOnSelect: true,
   arrows: true,
		  prevArrow: '<div class="slick-arrow slider-prev fa fa-angle-left"></div>',
  nextArrow: '<div class="slick-arrow slider-next fa fa-angle-right"></div>',
   slidesToShow:5,
		centerMode:true,
 });
