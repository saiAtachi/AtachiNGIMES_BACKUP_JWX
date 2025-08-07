
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	var body = $.request.body;
	if (body !== undefined) {

		var viewData = JSON.parse(body.asString());
		/*var schemaName = viewData.schemaName;
		var cdsName = viewData.cdsName;*/
		var schemaName 		= "AtachiNGIMES";
        var cdsName 		= "CDSAtachiNGIMES.";
		var flag = viewData.flag;
		var status  = viewData.status;
		var strtDate = viewData.strtDate;
		var endDate  = viewData.endDate;
	    var query = "";
		var conn = $.hdb.getConnection();
			
			query = "select  \"Status\", count(*) as \"count\"  from \""+schemaName+"\".\""+schemaName+"::"+cdsName+"Pepsi\" where   ";
			if(flag=="dates"){
				query = query+" \"Date\" between TO_TIMESTAMP('" + strtDate + "', 'dd/MM/yyyy HH24:MI:SS') and TO_TIMESTAMP('" + endDate + "', 'dd/MM/yyyy HH24:MI:SS') and "
			}
				if(status!="PASS & FAIL"){
			query = query+	"\"Status\" = '"+status+"' Group By \"Status\"";
			}
			else{
				query = query+	"1=1 Group By \"Status\"";
			}
	  var rs = conn.executeQuery(query);
	    
		var body = [];
	
		for (var i = 0; i < rs.length; i++) {
			body[i] = rs[i];
		}
		
		$.response.status = $.net.http.CREATED;
		$.response.setBody(JSON.stringify(body));

	} else {
		$.response.status = $.net.http.BAD_REQUEST;
		$.response.setBody("JSON Input format error or invalid input parameter"+count);
	}
} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);
} finally {

}
