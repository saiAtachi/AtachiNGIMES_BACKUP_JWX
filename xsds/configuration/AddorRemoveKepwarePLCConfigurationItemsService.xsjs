var responseBody = "";

$.import("sap.hana.xs.libs.dbutils", "xsds"); 
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
	// responseBody = responseBody + "try";
	var body = $.request.body;
	if (body !== undefined) {
		var viewData = JSON.parse(body.asString());

		var oJSONEntityData = viewData;

			var ConfigValuesObject = XSDS
				.$importEntity(
						"AtachiNGIMES",
						"CDSAtachiNGIMES.KepwarePLCTagSubscription",
						{
							TagSequenceId : {
								$key : "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::KepwarePLCTagSubcriptionId\""
							}
						});
		if (ConfigValuesObject !== undefined && ConfigValuesObject !== null) {
			// responseBody = responseBody + "ConfigValuesObject";

			var key = {
					UserName : oJSONEntityData.EntityName
				
			};

			var oConfigValues = ConfigValuesObject.$find(key);

			if (oConfigValues !== null) {
				
				if(oJSONEntityData.Condition == "ADD")
					oConfigValues.AttributeTagName = oConfigValues.AttributeTagName+oJSONEntityData.AttributeValues;
				else
					oConfigValues.AttributeTagName = oJSONEntityData.AttributeValues;
				oConfigValues.Last_Modified_time = new Date();
				oConfigValues.$save();
				responseBody = true;

			} else {

			
				var oConfigAttr = {};
				oConfigAttr.AttributeTagName =  oJSONEntityData.AttributeValues;
				oConfigAttr.UserName         = oJSONEntityData.EntityName;
				oConfigAttr.creation_time         = new Date();
				oConfigAttr.Last_Modified_time         = new Date();
						var newConfigValues = new ConfigValuesObject(oConfigAttr);
						newConfigValues.$save();
						responseBody = true;
						
			}	
			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify(responseBody));
		

		} else {
			$.response.status = $.net.http.BAD_REQUEST;
			$.response.setBody("Invalid Entity Name");
		}

	} else {
		$.response.status = $.net.http.BAD_REQUEST;
		$.response
				.setBody("JSON Input format error or invalid input parameter ");
	}

} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally {

}
