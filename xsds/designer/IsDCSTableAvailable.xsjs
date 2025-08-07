var schemaName = "";
var cdsName = "";


function isTableExist() {
        try {
            var conn1 = $.db.getConnection();
            var query1 = 'select * from '+schemaName+'"."UDA.' + dcsName + '"';
            var pstmt1 = conn1.prepareStatement(query1);
            pstmt1.execute();
            return true;
        } catch (exception) {
            return false;
        } finally {}
    }
var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var dcsName = viewData.DcsName;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var oEntity = isTableExist();
        if (oEntity) {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("AVAILABLE"));
        } else {
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("NOTAVAILABLE"));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + JSON.stringify(body));
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {
}