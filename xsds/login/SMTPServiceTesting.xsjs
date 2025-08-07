var responseBody = '';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    responseBody += "1";
    var subject = "Testing XSDS EMAIL";
    var body = "Testing";
    responseBody += "2";
    var smtpConnection = new $.net.SMTPConnection();
    responseBody += "3" + smtpConnection;
    var toAddress = [{
        address: "varumugam@atachisystems.com"
    }];
    var mail = new $.net.Mail({
        sender: {
            address: "varumugam@atachisystems.com"
        },
        to: toAddress,
        subject: subject,
        parts: [new $.net.Mail.Part({
            type: $.net.Mail.Part.TYPE_TEXT,
            text: body,
            contentType: "text/plain"
        })]
    });
    responseBody += "4";
    var returnValue = smtpConnection.send(mail);
    responseBody = "MessageId = " + returnValue.messageId + ", final reply = " + returnValue.finalReply;
    responseBody += "5";
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify(responseBody));
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}