$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var conn = $.hdb.getConnection();
        var assign = "UnAssign";
        var query = "select   \"FurnesName\",\"MachineName\",\"MoldName\",\"SectionName\",\"MoldStatus\",count(\"MoldName\") as Mouldcnt  from \"" + viewData.schemaName + "\".\"" + viewData.schemaName + "::" + viewData.cdsName + "MoldHistory\" where \"MoldStatus\" = '" + assign + "' group by \"MoldName\",\"MoldStatus\",\"FurnesName\",\"MachineName\",\"SectionName\" order by Mouldcnt desc";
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