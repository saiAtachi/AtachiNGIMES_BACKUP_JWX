// this function is use to compare two objects.
function iterateArray(conObj, inputObj) {

	for (var index = 0; index < inputObj.Value.length; index++) {
		if (conObj === null) {
			conObj = EntityObject.$field(inputObj.ColumnName).$eq(
					inputObj.Value[index]);

		} else {
			conObj = conObj.$or(EntityObject.$field(inputObj.ColumnName).$eq(
					inputObj.Value[index]));

		}

	}
	return conObj;
}

// this function is use to view selected entity results.  
var responseBody = null;

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {

	var body = $.request.body;
	if (body !== undefined) {
		var viewData = JSON.parse(body.asString());

		var sEntityName = viewData.EntityName;
		var condition = viewData.Condition;
		var startDate =viewData.startDate;
		var endDate =viewData.endDate;
	
		if (sEntityName !== undefined && sEntityName !== null
				&& sEntityName !== "") {
			var EntityObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName+ sEntityName);
			if (EntityObject !== undefined && EntityObject !== null) 
			{
				
				var oEntity=EntityObject.$findAll({CreatedTimeStamp:{$ge:(startDate)/*,$le: (endDate)*/ }});
			 	$.response.status = $.net.http.OK;
				$.response.setBody(JSON.stringify(oEntity));
				}
				
		
		
			} else {
				$.response.status = $.net.http.BAD_REQUEST;
				$.response.setBody("Invalid Entity Name");
			}
		} else {
			$.response.status = $.net.http.BAD_REQUEST;
			$.response.setBody("Entity Name is null or empty");
		}
	}
 catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

}
