// this function is use to create and delete DCS attributes.
var responseBody = "";
var schemaName = "";
var cdsName = "";
var XSDS = $.import("sap.hana.xs.libs.dbutils", "xsds");
$.sap.hana.xs.libs.dbutils.xsds;


try {

	var body = $.request.body;
	if (body !== undefined) {
		var viewData = JSON.parse(body.asString());
		var dcsName = viewData.EntityName;
		var equipmentName = viewData.EquipmentName;
		 schemaName = viewData.schemaName;
		 cdsName = viewData.cdsName;
		var PREVENTION = $.import(schemaName+".xsds.shopfloor", "DeleteAndModifyPreventionForDesignerObjects");
		var EntityObject = XSDS.$defineEntity("UDATemp."+dcsName, "\""+schemaName+"\"."
				+ "\"UDA." + dcsName + "\"", {
			/*$key : SerialNumber*/

		});
		var DCSObject = XSDS.$importEntity(schemaName,
				cdsName+"DataCollectionSet", {}, {
					$schemaName : schemaName
				});

		switch (viewData.Cmd) {
		case "ADD":

			
			var data=viewData.JSONData;
			if (EntityObject !== undefined && EntityObject !== null) {
				var oData = EntityObject.$query().$aggregate().$addFields({
				    maxSerialNumber: EntityObject.SerialNumber.$max()
				}).$execute();
				responseBody=responseBody+JSON.stringify(oData);
				if (oData !== null && oData.length > 0) {
					var nextSerialNumber = oData[0].maxSerialNumber + 1;
					data.SerialNumber = nextSerialNumber;
				} else {
					data.SerialNumber = 0;
				}
				var oEntity = new EntityObject(data);
				oEntity.$save();
				//PREVENTION.preventDeleteAndModifyWithObject(partObject);
				PREVENTION.preventDeleteAndModify(DCSObject, {"DcsName":dcsName})
				$.response.status = $.net.http.CREATED;
				$.response.setBody(JSON.stringify("Data insertion success."));
			} else {

			}
			break;

		case "REMOVE":
			var oEntity = EntityObject.$get({SerialNumber:viewData.SerialNumber});
			if(oEntity!==null)
				{
				oEntity.$discard();
				$.response.status = $.net.http.CREATED;
				$.response.setBody(JSON.stringify("Data deletion success."));
				}else
					{
					$.response.status = $.net.http.CREATED;
					$.response.setBody(JSON.stringify("Unable to delete the data."));
					}

			
			break;
		case "GET":
			var conn = $.hdb.getConnection();
			var query = 'SELECT * FROM "'+schemaName+'"."UDA.' + dcsName + '"'
					+ ' WHERE "EquipmentName" = ?';
			var rs = conn.executeQuery(query, equipmentName);
			var body=[];
			for(var i = 0; i < rs.length; i++){
				
				body[i] = rs[i];
				
				}

			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify(body));

			break;
			
		case "EQPGET":
			var conn = $.hdb.getConnection();
			var query = 'SELECT * FROM "'+schemaName+'"."UDA.' + dcsName + '"'
					+ ' WHERE "EquipmentName"= ?';
			responseBody = responseBody + query;
			var rs = conn.executeQuery(query, viewData.EquipmentName);
			var body=[];
			for(var i = 0; i < rs.length; i++){
				
				body[i] = rs[i];
				
				}

			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify(body));

			break;
		case "GET_ALL":
			var conn1 = $.hdb.getConnection();
			var query1 = 'SELECT * FROM "'+schemaName+'"."UDA.' + dcsName + '"';			
			var rs1 = conn1.executeQuery(query1);
			var body1=[];
			for(var index = 0; index < rs1.length; index++){				
				body1[index] = rs1[index];				
			}			
			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify(body1));
			break;
				
		default:
			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify("Invalid Cmd"));
		}

	} else {
		$.response.status = $.net.http.BAD_REQUEST;
		$.response
				.setBody("JSON Input format error or invalid input parameter "
						+ JSON.stringify(body));
	}
} catch (exception) {
	responseBody = responseBody + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally {
}
