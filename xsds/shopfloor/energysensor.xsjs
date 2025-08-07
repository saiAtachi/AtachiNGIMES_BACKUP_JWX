
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	var body = $.request.body;
	if (body !== undefined) {

		var viewData = JSON.parse(body.asString());
		var oJSONEntityData = viewData.JSONEntityData;
		
		var schemaName = viewData.schemaName;
		var cdsName = viewData.cdsName;
		
		var conn = $.hdb.getConnection();
		 
		var query = "select *  from \""+schemaName+"\".\""+schemaName+"::"+cdsName+"ElectricityData\" ORDER BY \"IndexValue\" DESC limit 24";
		
	    var rs = conn.executeQuery(query);
	    
		var body = [];
	
		for (var i = 0; i < rs.length; i++) {
			////////count=rs[0];
			body[i] = rs[i];
		}
		
	
		
	    
	   
		$.response.status = $.net.http.CREATED;
		$.response.setBody(JSON.stringify(body));
		//$.response.setBody(JSON.stringify(oJSONEntityData.Date+""+oJSONEntityData.FoodType+""+oJSONEntityData.NameOfTheResturant+""+oJSONEntityData.EmployeeName+query));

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
