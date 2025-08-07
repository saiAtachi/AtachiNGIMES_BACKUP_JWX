$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var conn = $.hdb.getConnection();
        var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",A."StartTimeStamp",A."CreatedTimeStamp",A."FinishTimeStamp",B."Observations",B."Parameter" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCMapping\" B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? and A."ProcessStep"=? order by B."MapId"';
        var rs = conn.executeQuery(query, viewData.BatchNumber, viewData.OperationName);
        var body = [];
        for (var i = 0; i < rs.length; i++) {
            body[i] = rs[i];
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(body));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}