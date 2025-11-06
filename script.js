$(document).ready(function(){
    $('#gst').change(function(){
        var amount = parseFloat($('#amount').val());
        var gstPercent = parseFloat($('#gst').val());

        if(!isNaN(amount) && !isNaN(gstPercent)){
            var gstAmt = (amount * gstPercent) / 100;
            var total = amount + gstAmt;
            $('#actual').text(amount.toFixed(2));
            $('#gstAmt').text(gstAmt.toFixed(2));
            $('#total').text(total.toFixed(2));
        }
    });

    $('#reset').click(function(){
        $('#amount').val('');
        $('#gst').val('');
        $('#actual, #gstAmt, #total').text('0.00');
    });
});