var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var EntityObject ="";
//var EntityObject = XSDS.$importEntity("AtachiNGIMES","CDSAtachiNGIMES.EquipmentMaintenanceLog");

try {
	var body = $.request.body;
	if (body !== undefined) {
		
		var viewData = JSON.parse(body.asString());
		var json = viewData.EntityObject;
		var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        EntityObject = XSDS.$importEntity(schemaName,cdsName+"DMSCollaboration",
        		{
        	});

	           
				if (EntityObject !== undefined && EntityObject !== null) {
					
					json.creation_time=new Date();
					//new Date(json.CollectedOn);
					var oEntity = new EntityObject(json);
					
					oEntity.$save();
				
					$.response.status = $.net.http.CREATED;
					$.response.setBody(JSON.stringify("Data insertion success.",+EntityObject));
				} }	else
				{
					$.response.status = $.net.http.BAD_REQUEST;
					$.response.setBody("Invalid Entity Name=");
				}
		
		
					
	} catch (exception) {
		responseBody = responseBody + 'Exception===>' + exception.message;
		$.response.status = $.net.http.BAD_REQUEST;
		$.response.setBody(responseBody);

	} 





