var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var action = viewData.Action;
        if (action === "getTimeLoss") {
            var conn = $.hdb.getConnection();
            var query = 'select "Key","Value" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRMapping\" WHERE "PDSObjectID"=? order by "MapId"';
            var rs = conn.executeQuery(query, viewData.PDSObjectID);
            var returnData = [];
            for (var i = 0; i < rs.length; i++) {
                returnData[i] = rs[i];
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(returnData));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}