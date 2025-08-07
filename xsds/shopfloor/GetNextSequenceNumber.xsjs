function getNextKey(sequenceName,schemaName,cdsName) {
    var conn = $.db.getConnection();
    conn.prepareStatement("SET SCHEMA \""+schemaName+"\"").execute();
    var pstmt = null;
    pstmt = conn.prepareStatement('SELECT \"'+schemaName+'\".\"'+schemaName+'.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
    var keyValue = '';
    var rs = null;
    if (pstmt != null) {
        rs = pstmt.executeQuery();
        if (rs.next()) {
            keyValue = rs.getInteger(1);
        }
    } else {
        keyValue = 0;
    }
    rs.close();
    pstmt.close();
    return keyValue;
}
var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;
        var sequenceName 	= viewData.SequenceName;
        var value = getNextKey(sequenceName,schemaName,cdsName);
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify(value));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
    var sequenceName = "UnitNumberSequence";
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}