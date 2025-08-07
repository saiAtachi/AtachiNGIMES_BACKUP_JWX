$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var docid = viewData.docid;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var conn = $.hdb.getConnection();
        if (docid != "" && docid != null) var query = "select \"DocumentId\",count(*) as HCcnt,\"DocumentName\",\"Action\" from \"" + schemaName + "\".\"" + schemaName + "::" + cdsName + "DocumentHistory\" where \"DocumentId\"='" + docid + "'  group by  \"DocumentId\",\"DocumentName\",\"Action\"";
        else var query = "select count(*) as HCcnt,\"Action\" from \"" + schemaName + "\".\"" + schemaName + "::" + cdsName + "DocumentHistory\"  group by  \"Action\"";
        var rs = conn.executeQuery(query);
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