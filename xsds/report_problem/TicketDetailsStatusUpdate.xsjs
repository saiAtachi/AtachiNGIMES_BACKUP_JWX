var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var keyData = viewData.KeyData;
    var Status = viewData.Status;
    var schemaName = viewData.schemaName;
    var cdsName = viewData.cdsName;
    var TicketDetailsObject = XSDS.$importEntity(schemaName, cdsName + "TicketDetails");
    var entityObject = {};
    if (TicketDetailsObject !== null && TicketDetailsObject !== undefined) {
        var oEntity = TicketDetailsObject.$get({
            TicketID: keyData
        });
        if (oEntity != "" && oEntity != null) {
            oEntity.Status = Status;
            oEntity.$save();
            $.response.status = $.net.http.OK;
            responseBody = 'Status Updated Successfully';
            $.response.setBody(JSON.stringify(responseBody));
        } else {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Entity Object does not Exits."));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=" + TicketDetailsObject);
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}