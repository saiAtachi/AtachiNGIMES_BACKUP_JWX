var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;
        var oJSONEntityData = viewData.JSONEntityData;
        var finishedGoodKey = viewData.KeyData;
        
        var finishedGoodsMasterObject = XSDS.$importEntity(schemaName,cdsName+"FinishedGoodStore", {
            FinishedGoodKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::FinishedGoodStore\""
            }
        });
        
        var finishedgoodskeyObj = finishedGoodsMasterObject.$get(finishedGoodKey);
        
        
        if (finishedgoodskeyObj !== null) {
            if (oJSONEntityData.ProductStatus === "APPROVED") {
                finishedgoodskeyObj.SampledQuantity = oJSONEntityData.SampledQuantity;
                finishedgoodskeyObj.ApprovedQuantity = oJSONEntityData.ApprovedQuantity;
                finishedgoodskeyObj.RejectedQuantity = oJSONEntityData.RejectedQtyCheck;
                finishedgoodskeyObj.SampledDate = new Date();
                finishedgoodskeyObj.ApprovedBy = oJSONEntityData.ApprovedBy;
                finishedgoodskeyObj.ProductStatus = oJSONEntityData.ProductStatus;
                finishedgoodskeyObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify(" Finished Goods Sampling Approved Successfully"));
            }
            if (oJSONEntityData.ProductStatus === "REJECTED") {
                finishedgoodskeyObj.SampledQuantity = oJSONEntityData.SampledQuantity;
                finishedgoodskeyObj.RejectedQuantity = oJSONEntityData.RejectedQuantity;
                //finishedgoodskeyObj.ReSampleDate = oJSONEntityData.ReSampleDate;
                finishedgoodskeyObj.SampledDate = new Date();
                finishedgoodskeyObj.ApprovedBy = oJSONEntityData.ApprovedBy;
                finishedgoodskeyObj.ProductStatus = oJSONEntityData.ProductStatus;
                finishedgoodskeyObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify(" Receiving Material Sampling Rejected Successfully"));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(JSON.stringify("Finished Goods Key Not Available!"));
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