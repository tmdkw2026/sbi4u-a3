let scale = 1;

$(document).ready(function() {
    // Time is defined in milliseconds (5000ms = 5 seconds)
    $('html, body').scrollLeft(3000);
    $('html, body').scrollTop(3000);
});

$(window).on('load', function () {

  $('html, body').scrollLeft(5000);
  $('html, body').scrollTop(5000);

});


function updateZoom() {

  $('.img-container').css('transform', `scale(${scale})`);

}



$('#zoomIn').on('click', function () {

  scale += 1.0;

  updateZoom();

});


$('#zoomOut').on('click', function () {

  if (scale > 0.2) {

    scale -= 1.0;

    updateZoom();

  }

});

$('#reset').on('click', function () {

  scale = 1;

  updateZoom();

});

$('#dark').on('click', function(){
  $("body").css("background-color", "black")
  $(".cls-28").css("fill", "white")

})
$('#light').on('click', function(){
  $("body").css("background-color", "white")
  $(".cls-28").css("fill", "black")
})

$(document).on('mouseover', '*', function(event) {
    // Prevent the event from bubbling up to parent elements
    event.stopPropagation(); 
    
    // Check if the current element has an ID
    if (this.id) {
        console.log("id: " + this.id);
    }
});

// $(document).on('mouseover', '*', function(event) {
//     // Prevent the event from bubbling up to parent elements
//     event.stopPropagation(); 
    
//     // Retrieve the class attribute using jQuery
//     var elementClass = $(this).attr('class'); 
    
//     // Log the class if it exists, otherwise log a placeholder message
//     console.log("class:")
//     console.log(elementClass ? elementClass : 'No class assigned');
// });




$('.cls-4, .cls-5, .cls-2, .cls-6, .cls-7').on('click', function(e) {
    e.stopPropagation();
    $('.cls-4, .cls-5, .cls-2, .cls-6, .cls-7').removeClass('selected');
    $(this).addClass('selected');





});

$("body").on('click', function() {
   
    $('.cls-4, .cls-5, .cls-2, .cls-6, .cls-7').removeClass('selected');
    console.log("click")

});