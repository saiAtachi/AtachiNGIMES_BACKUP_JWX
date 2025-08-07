var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var partKey = viewData.KeyData;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var PartMasterObject = XSDS.$importEntity(schemaName, cdsName+"MaterialMaster", {
            PartMasterKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::MaterialMaster\""
            }
        });
        
        var partkeyObj = PartMasterObject.$get(partKey);
        if (partkeyObj !== null) {
            if (oJSONEntityData.QCStatus === "APPROVED") {
                partkeyObj.SampledQuantity = oJSONEntityData.SampledQuantity;
                partkeyObj.ApprovedQuantity = oJSONEntityData.ApprovedQuantity;
                partkeyObj.TotalQuantity = oJSONEntityData.ApprovedQuantity;
                partkeyObj.ReSampleDate = oJSONEntityData.ReSampleDate;
                partkeyObj.SampledDate = new Date();
                partkeyObj.ApprovedBy = oJSONEntityData.ApprovedBy;
                partkeyObj.QCStatus = oJSONEntityData.QCStatus;
                partkeyObj.RejectedQuantity = oJSONEntityData.RejectedQtyCheck;
                partkeyObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify(" Receiving Material Sampling Updated Successfully"));
            }
            if (oJSONEntityData.QCStatus === "REJECTED") {
                partkeyObj.SampledQuantity = oJSONEntityData.SampledQuantity;
                partkeyObj.RejectedQuantity = oJSONEntityData.RejectedQuantity;
                partkeyObj.SampledDate = new Date();
                partkeyObj.ApprovedBy = oJSONEntityData.ApprovedBy;
                partkeyObj.QCStatus = oJSONEntityData.QCStatus;
                partkeyObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify(" Receiving Material Sampling Updated Successfully"));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(JSON.stringify("Part Key Not Available!"));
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