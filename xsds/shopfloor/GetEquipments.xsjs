$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
getCount();

function getCount() {
    try {
    	var body = $.request.body;
    	if(body !== undefined) {
    	var viewData 		= JSON.parse(body.asString());
        var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;
        var conn = $.hdb.getConnection();
        var query = 'select "EquipmentName" from "'+schemaName+'"."'+schemaName+'::'+cdsName+'Equipment"';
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
        responseBody = responseBody + exception.message;
        $.response.setBody("in getCount catch:" + responseBody);
    }
}

function getData() {
    try {
    	var body = $.request.body;
    	if(body !== undefined) {
    	var viewData 		= JSON.parse(body.asString());
        var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;
        var processID = $.request.parameters.get('pId');
        var entityData = {};
        var recordsOut = {};
        var equipmentEntity = XSDS.$importEntity(schemaName, cdsName+"Equipment", {}, {
            $schemaName: schemaName
        });
        var equipmentTab = equipmentEntity.$query().$execute();
        recordsOut.count = equipmentTab.length;
        entityData.recordsOut = recordsOut;
        $.response.setBody(JSON.stringify(entityData));
    	} else {
    	    $.response.status = $.net.http.BAD_REQUEST;
    	    $.response.setBody("JSON Input format error or invalid input parameter ");
    	}
    } catch (exception) {
        responseBody = responseBody + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("in catch:" + responseBody);
    } finally {}
}