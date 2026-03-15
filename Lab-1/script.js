$(document).ready(function() {

    $('#btn-about').click(function() {
        $('.page').addClass('hidden');
        $('#about-page').removeClass('hidden');
    });

    let images = ["./images/1.jpg", "./images/2.jpg", "./images/3.jpg", "./images/4.jpg"];
    let currentIndex = 0;

    setInterval(function() {
        $('#gallery-img').fadeOut(500, function() {
            currentIndex = (currentIndex + 1) % images.length;
            $(this).attr('src', images[currentIndex]).fadeIn(500);
        });
    }, 3000);

    $('#btn-gallery').click(function() {
        $('.page').addClass('hidden');
        $('#gallery-page').removeClass('hidden');
    });

    $('#btn-services').click(function() {
        $('.page').addClass('hidden');
        $('#services-page').removeClass('hidden');
    });

    $('#btn-complain').click(function() {
        $('.page').addClass('hidden');
        $('#complain-page').removeClass('hidden');
        $('#form-box').removeClass('hidden');
        $('#preview-box').addClass('hidden');
    });

    $('#send-btn').click(function() {
        let userName = $('#name-input').val();
        let userEmail = $('#email-input').val();
        let userPhone = $('#phone-input').val();
        let userComplain = $('#complain-input').val();

        $('#show-name').text(userName);
        $('#show-email').text(userEmail);
        $('#show-phone').text(userPhone);
        $('#show-complain').text(userComplain);

        $('#form-box').addClass('hidden');
        $('#preview-box').removeClass('hidden');
    });

    $('#edit-btn').click(function() {
        $('#preview-box').addClass('hidden');
        $('#form-box').removeClass('hidden');
    });

});