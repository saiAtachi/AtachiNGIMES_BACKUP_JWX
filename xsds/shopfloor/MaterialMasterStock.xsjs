var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        var PartMasterObject = XSDS.$importEntity(schemaName, cdsName+"MaterialStock", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::MaterialStockId\""
            }
        });
        var materialMasterObject = XSDS.$importEntity(schemaName, cdsName+"MaterialMaster");
        
        var now = new Date()
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        var currentDate = now.getDate() + "-" + months[now.getMonth()] + "-" + now.getFullYear()
        var oJSONEntityData = viewData.JSONEntityData;
        var opentStock = oJSONEntityData.OpentStock;
        var issueQuantity = oJSONEntityData.IssueQuantity;
        var receipt = oJSONEntityData.Receipt;
        var partKey = viewData.KeyData;
        if (PartMasterObject !== null) {
            var oEntity = new PartMasterObject(oJSONEntityData);
            oEntity.CloseStock = opentStock - (issueQuantity + receipt);
            oEntity.RecievedDate = currentDate;
            oEntity.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify(" Material Stock Created Successfully"));
            var partkeyObj = materialMasterObject.$get(partKey);
            if (partkeyObj !== null) {
                partkeyObj.TotalQuantity = (partkeyObj.TotalQuantity - issueQuantity);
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