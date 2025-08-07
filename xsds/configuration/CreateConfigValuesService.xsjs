var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName; 
        
        var ConfigAttrObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationAttributes", {}, {
            $schemaName: schemaName
        });
        var ConfigValuesObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationValues", {
            SequenceId: {
                $key:"\""+schemaName+"\".\""+schemaName+".sequence::ConfigValuesId\""
            }
        });
        if (ConfigAttrObject !== undefined && ConfigAttrObject !== null) {
            var oConfigAttr = ConfigAttrObject.$findAll({
                EntityType: oJSONEntityData.EntityType
            });
            if (oConfigAttr !== null) {
                for (var indexOut = 0; indexOut < oConfigAttr.length; indexOut++) {
                    if (ConfigValuesObject !== undefined && ConfigValuesObject !== null) {
                        var key = {
                            ConfigurationName: oJSONEntityData.ConfigurationName,
                            EntityName: oJSONEntityData.EntityName,
                            ConfigurationAttribute: {
                                AttributeName: oConfigAttr[indexOut].AttributeName,
                                EntityType: oConfigAttr[indexOut].EntityType
                            }
                        };
                        var oConfigValues = ConfigValuesObject.$find(key);

                        if (oConfigValues !== null && oConfigValues.ConfigurationAttribute.EntityType === oConfigAttr[indexOut].EntityType && oConfigValues.ConfigurationAttribute.AttributeName === oConfigAttr[indexOut].AttributeName) {
                            responseBody = "No Changes to Modifiy.";
                        } else {
                            var newConfigValues = new ConfigValuesObject({
                                ConfigurationName: oJSONEntityData.ConfigurationName,
                                EntityName: oJSONEntityData.EntityName,
                                AttributeValues: oJSONEntityData.AttributeValues
                            });
                            newConfigValues.ConfigurationAttribute = oConfigAttr[indexOut];
                            newConfigValues.$save();
                            responseBody = "Configuration Object created or saved successfully";
                        }
                    } else {
                        $.response.status = $.net.http.BAD_REQUEST;
                        $.response.setBody("Invalid Entity Name");
                    }
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(responseBody));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Configuration Attributes not available for EntityType=" + oJSONEntityData.EntityType);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("ConfigAttrObject Object is null");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}