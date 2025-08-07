var responseBody = "";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
	var body = $.request.body;
	if(body !== undefined) {
	var viewData 		= JSON.parse(body.asString());
    var schemaName 		= viewData.schemaName;
    var cdsName 		= viewData.cdsName;
	var conn = $.hdb.getConnection();
	var query = "SELECT Distinct TABLE_NAME,COLUMN_NAME,DATA_TYPE_NAME FROM TABLE_COLUMNS WHERE DATA_TYPE_NAME in ('INTEGER','DECIMAL') and TABLE_NAME in ('"+schemaName+"::"+cdsName+"Part','"+schemaName+"::"+cdsName+"Equipment') and COLUMN_NAME !='ModelTransactions.TransactionId' order by TABLE_NAME,COLUMN_NAME";
	var rs = conn.executeQuery(query);
	var returnData = [];
	for (var i = 0; i < rs.length; i++) {
		returnData[i] = rs[i];
	}
	$.response.status = $.net.http.CREATED;
	$.response.setBody(JSON.stringify(returnData));
	} else {
	    $.response.status = $.net.http.BAD_REQUEST;
	    $.response.setBody("JSON Input format error or invalid input parameter ");
	}
} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

}
