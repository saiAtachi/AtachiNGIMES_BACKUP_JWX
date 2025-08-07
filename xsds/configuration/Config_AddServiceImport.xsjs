var responseBody = "";
var schemaName="";
var cdsName="";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;



function insertImportDetails(entityKey, entityNameParam, importType, importJobIdParam) {
    var entityObject = {};
    try {
    	var ImportHeaderObject = XSDS.$importEntity(schemaName, cdsName+"ImportHeader");
    	var ImportDetailsObject = XSDS.$importEntity(schemaName, cdsName+"ImportDetails", {
    	    DetailId: {
    	        $key: "\""+schemaName+"\".\""+schemaName+".sequence::ImportDetailsId\""
    	    }
    	});
        var importObject = ImportHeaderObject.$get({
            ImportJobId: importJobIdParam
        });
        entityObject.RecordId = entityKey;
        entityObject.RecordType = entityNameParam;
        entityObject.ImportType = importType;
        entityObject.ImportHeaderRef = importObject;
        var oEntity1 = new ImportDetailsObject(entityObject);
        oEntity1.$save();
        return oEntity1.DetailId;
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    } finally {}
}
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var keyData = viewData.Key;
        var AttrValue = viewData.AttrValue;
        var importJobIdParam = viewData.ImportJobId;
        
         schemaName = viewData.schemaName;
         cdsName    = viewData.cdsName;
        
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationValues", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConfigValuesId\""
            }
        });
        var ConfigAttrObject = XSDS.$importEntity(schemaName,cdsName +"ConfigurationAttributes", {}, {
            $schemaName: schemaName
        });
        var importType = "";
        var oEntity = EntityObject.$find(keyData);
        var configAttr = ConfigAttrObject.$get(keyData.ConfigurationAttribute);
        var detailId = null;
        if (configAttr !== null) {
            if (oEntity !== null) {
                importType = "PENDING_DECISION";
                var keyValue = keyData.EntityName + ".." + keyData.ConfigurationName;
                var objectType = keyData.ConfigurationAttribute.EntityType + ".." + keyData.ConfigurationAttribute.AttributeName;
                detailId = insertImportDetails(keyValue, objectType, importType, importJobIdParam);
            } else {
                keyData.AttributeValues = AttrValue;
                oEntity = new EntityObject(keyData);
                oEntity.ConfigurationAttribute = configAttr;
                oEntity.$save();
                importType = "INSERTED_NEW";
                var keyValue = keyData.EntityName + ".." + keyData.ConfigurationName;
                var objectType = keyData.ConfigurationAttribute.EntityType + ".." + keyData.ConfigurationAttribute.AttributeName;
                detailId = insertImportDetails(keyValue, objectType, importType, importJobIdParam);
            }
        } else {
            importType = "ATTRIBUTE_NOT_AVAILABLE";
            var keyValue = keyData.EntityName + ".." + keyData.ConfigurationName;
            var objectType = keyData.ConfigurationAttribute.EntityType + ".." + keyData.ConfigurationAttribute.AttributeName;
            detailId = insertImportDetails(keyValue, objectType, importType, importJobIdParam);
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify({
            DetailId: detailId,
            AttributeValue: AttrValue
        }));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}