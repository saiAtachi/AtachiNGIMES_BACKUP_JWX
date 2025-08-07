var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function getNextKey(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \"" + schemaName + "\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('SELECT \"' + schemaName + '\".\"' + schemaName + '.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
        var keyValue = '';
        var rs = null;
        if (pstmt != null) {
            rs = pstmt.executeQuery();
            if (rs.next()) {
                keyValue = rs.getInteger(1);
            }
        } else {
            keyValue = 0;
        }
        rs.close();
        pstmt.close();
        return keyValue;
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception while getting sequence =" + sequenceName + "Exception is " + exception.message);
    }
}
try {
    var body = $.request.body;
    var responseMsg = 'responseMsg';
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var unitNumber = viewData.unitNumber;
        var boxNumber = viewData.boxNumber;
        var userId = viewData.userId;
        var btnClicked = viewData.btnClicked;
        var btnStatusBtn = viewData.btnStatusBtn;
        
        var unitNumberCheck = '';
        var testres = btnClicked;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {}, {
            $schemaName: schemaName
        });
        var BoxInsertObject = XSDS.$importEntity(schemaName, cdsName + "BoxContents", {
            BoxContentsId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::BoxContentId\""
            }
        });
        var BoxObject = XSDS.$importEntity(schemaName, cdsName + "Box", {}, {
            $schemaName: schemaName
        });
        var BoxHistoryObject = XSDS.$importEntity(schemaName, cdsName + "BoxHistory", {
            BoxHistoryId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::BoxId\""
            }
        }, {
            $schemaName: schemaName
        });
        unitNumberCheck = BoxInsertObject.$find({
            UnitKey: unitNumber
        });
        var boxcontent = UnitObject.$find({
            UnitNumber: unitNumber
        });
        var boxNumberCheck = BoxObject.$get({
            BoxNumber: boxNumber
        });
        if (btnClicked != null && btnClicked != '' && btnClicked == 'New Box') {
            var boxtableInsertObject = {};
            boxtableInsertObject.BoxNumber = "BOX" + getNextKey("BoxNumberId");
            boxtableInsertObject.CreationUser = userId;
            boxtableInsertObject.CreationTime = new Date();
            boxtableInsertObject.BoxContentType = 'Test BoxContentType';
            boxtableInsertObject.Status = btnStatusBtn;
            var newBoxEntity = new BoxObject(boxtableInsertObject);
            newBoxEntity.$save();
            // Inserting Values into BoxContents table -- start
            var boxInsertObject = {};
            boxInsertObject.BoxNumber = BoxObject.$get({
                BoxNumber: boxtableInsertObject.BoxNumber
            });
            //boxInsertObject.UnitKey =  UnitObject.$get({UnitKey:boxcontent.UnitKey});
            var newentity = new BoxInsertObject(boxInsertObject);
            newentity.$save();
            // Inserting Values into BoxContent table -- End
            // Inserting Values into BoxHistory table -- start
            var boxHistorytableInsertObject = {};
            boxHistorytableInsertObject.BoxNumber = BoxObject.$get({
                BoxNumber: boxtableInsertObject.BoxNumber
            });
            boxHistorytableInsertObject.ActionUser = userId;
            boxHistorytableInsertObject.Action = btnClicked;
            boxHistorytableInsertObject.ActionDate = new Date();
            boxHistorytableInsertObject.BoxContentTrackingNumber = unitNumber;
            var newHistoryEntity = new BoxHistoryObject(boxHistorytableInsertObject);
            newHistoryEntity.$save();
            // Inserting Values into BoxHistory table -- end
            responseMsg = boxHistorytableInsertObject.BoxNumber;
            $.response.status = $.net.http.OK;
            // $.response.setBody(JSON.stringify(responseMsg));
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && btnClicked != null && btnClicked != '' && btnClicked == 'Add') {
            if (unitNumberCheck != null && unitNumberCheck != undefined && unitNumberCheck.BoxNumber.BoxNumber != null) {
                if (boxNumberCheck.Status == 'Open' || boxNumberCheck.Status == 'ReOpen') {
                    responseMsg = "Warning: The Provided Unit Number Already Existed in Box: " + unitNumberCheck.BoxNumber.BoxNumber + ". Plese Provide The New Unit Number.";
                } else {
                    responseMsg = "Warning: The Box Status Must Be Open/ReOpen To Add New Unit.";
                }
            } else if (unitNumberCheck == undefined || unitNumberCheck == null) {
                if (boxNumberCheck.Status == 'Open' || boxNumberCheck.Status == 'ReOpen') {
                    // Box --start
                    var boxUpdate = BoxObject.$get({
                        BoxNumber: boxNumber
                    });
                    if (boxNumberCheck.Status == 'ReOpen') {
                        boxUpdate.ReOpenUser = userId;
                        boxUpdate.ReOpenTime = new Date();
                    }
                    boxUpdate.BoxContentType = unitNumber;
                    boxUpdate.Status = boxNumberCheck.Status;
                    boxUpdate.$save();
                    // Box -- end
                    // Inserting Values into BoxContents table -- start
                    var boxInsertObject1 = {};
                    boxInsertObject1.BoxNumber = BoxObject.$get({
                        BoxNumber: boxNumber
                    });
                    //boxInsertObject1.UnitKey =  UnitObject.$get({UnitKey:boxcontent.UnitKey});
                    boxInsertObject1.UnitKey = unitNumber;
                    boxInsertObject1.AddUser = userId;
                    boxInsertObject1.AddTime = new Date();
                    var newentity = new BoxInsertObject(boxInsertObject1);
                    newentity.$save();
                    // Inserting Values into BoxContent table -- End
                    // Inserting Values into BoxHistory table -- start
                    var boxHistorytableInsertObject = {};
                    boxHistorytableInsertObject.BoxNumber = BoxObject.$get({
                        BoxNumber: boxNumber
                    });
                    boxHistorytableInsertObject.ActionUser = userId;
                    boxHistorytableInsertObject.Action = btnClicked;
                    boxHistorytableInsertObject.ActionDate = new Date();
                    boxHistorytableInsertObject.BoxContentTrackingNumber = unitNumber;
                    var newHistoryEntity = new BoxHistoryObject(boxHistorytableInsertObject);
                    newHistoryEntity.$save();
                    // Inserting Values into BoxHistory table -- end
                    responseMsg = " Unit Number is Successfully Added To Box.";
                } else {
                    responseMsg = "Warning: Box Status Must Be Open To Add New Units To Box.";
                }
            }
            $.response.setBody(JSON.stringify(responseMsg));
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && (boxNumberCheck.Status == 'ReOpen' || boxNumberCheck.Status == 'Open') && btnClicked == 'ReOpen') {
            responseMsg = "Warning: Box is Aleardy Opened. Please Select Other Oparation.";
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && (boxNumberCheck.Status == 'Close') && btnClicked == 'Close') {
            responseMsg = "Warning: Box is Aleardy Closed. Please Select Other Oparation.";
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && (boxNumberCheck.Status == 'Remove') && btnClicked == 'Remove') {
            responseMsg = "Warning: Box is Aleardy Removed. Please Select Other Oparation.";
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && btnClicked != null && btnClicked != '' && btnClicked == 'Close') {
            if (boxNumberCheck.Status == 'ReOpen' || boxNumberCheck.Status == 'Open') {
                boxNumberCheck.CloseUser = userId;
                boxNumberCheck.CloseTime = new Date();
            } else {
                responseMsg = "Warning: The Box Status Must Be Open/ReOpen To Close The Box.";
            }
            // Inserting Values into BoxContents table -- start 
            var boxInsertObject = BoxInsertObject.$find({
                BoxNumber: {
                    BoxNumber: boxNumber
                }
            });
            //boxInsertObject.UnitKey =  UnitObject.$get({UnitKey:boxcontent.UnitKey});
            boxInsertObject.UnitKey = unitNumber;
            if (responseMsg != null && responseMsg != '' && (responseMsg.indexOf('Warning') == -1)) {
                boxNumberCheck.BoxContentType = unitNumber;
                boxNumberCheck.Status = btnStatusBtn;
                boxNumberCheck.$save();
                boxInsertObject.$save();
                responseMsg = "Box Is " + btnStatusBtn + "ed Successfully.";
                // Inserting Values into BoxContent table -- End
                // Inserting Values into BoxHistory table -- start
                var boxHistorytableInsertObject = {};
                boxHistorytableInsertObject.BoxNumber = BoxObject.$get({
                    BoxNumber: boxNumber
                });
                boxHistorytableInsertObject.ActionUser = userId;
                boxHistorytableInsertObject.Action = btnClicked;
                boxHistorytableInsertObject.ActionDate = new Date();
                boxHistorytableInsertObject.BoxContentTrackingNumber = unitNumber;
                var newHistoryEntity = new BoxHistoryObject(boxHistorytableInsertObject);
                newHistoryEntity.$save();
                // Inserting Values into BoxHistory table -- end
            }
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && btnClicked != null && btnClicked != '' && btnClicked == 'ReOpen') {
            if (boxNumberCheck.Status == 'Close') {
                boxNumberCheck.ReOpenUser = userId;
                boxNumberCheck.ReOpenTime = new Date();
            } else {
                responseMsg = "Warning: The Box Status Must Be Close To ReOpen The Box.";
            }
            // Inserting Values into BoxContents table -- start 
            var boxInsertObject = BoxInsertObject.$find({
                BoxNumber: {
                    BoxNumber: boxNumber
                }
            });
            //boxInsertObject.UnitKey =  UnitObject.$get({UnitKey:boxcontent.UnitKey});
            boxInsertObject.UnitKey = unitNumber;
            if (responseMsg != null && responseMsg != '' && (responseMsg.indexOf('Warning') == -1)) {
                boxNumberCheck.BoxContentType = unitNumber;
                boxNumberCheck.Status = btnStatusBtn;
                boxNumberCheck.$save();
                boxInsertObject.$save();
                responseMsg = "Box Is " + btnStatusBtn + "ed Successfully.";
                // Inserting Values into BoxContent table -- End
                // Inserting Values into BoxHistory table -- start
                var boxHistorytableInsertObject = {};
                boxHistorytableInsertObject.BoxNumber = BoxObject.$get({
                    BoxNumber: boxNumber
                });
                boxHistorytableInsertObject.ActionUser = userId;
                boxHistorytableInsertObject.Action = btnClicked;
                boxHistorytableInsertObject.ActionDate = new Date();
                boxHistorytableInsertObject.BoxContentTrackingNumber = unitNumber;
                var newHistoryEntity = new BoxHistoryObject(boxHistorytableInsertObject);
                newHistoryEntity.$save();
                // Inserting Values into BoxHistory table -- end
            }
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && btnClicked != null && btnClicked != '' && btnClicked == 'RemoveAll') {
            if (boxNumberCheck.Status == 'Close') {
                responseMsg = "Warning: The Box Status Must Be open To remove All units";
            } else {
                var boxHistorytableInsertObject = {};
                boxHistorytableInsertObject.BoxNumber = BoxObject.$get({
                    BoxNumber: boxNumber
                });
                boxHistorytableInsertObject.ActionUser = userId;
                boxHistorytableInsertObject.Action = btnClicked;
                boxHistorytableInsertObject.ActionDate = new Date();
                boxHistorytableInsertObject.BoxContentTrackingNumber = unitNumber;
                var newHistoryEntity = new BoxHistoryObject(boxHistorytableInsertObject);
                newHistoryEntity.$save();
                //var boxcontent = UnitObject.$find({UnitNumber:unitNumber});
                // Removing from Box Content Table - start
                var boxInsertObject = BoxInsertObject.$findAll({
                    BoxNumber: {
                        BoxNumber: boxNumber
                    }
                });
                for (var i = 0; i < boxInsertObject.length; i++) {
                    boxInsertObject[i].$discard();
                }
                // Removing from Box Content Table - end
                // Removing from Box  Table - start
                var boxNumberCheck = BoxObject.$get({
                    BoxNumber: boxNumber
                });
                boxNumberCheck.$discard();
                responseMsg = "Removed All Successfully";
            }
            // Removing from Box  Table - end
        } else if (boxNumberCheck != undefined && boxNumberCheck != null && btnClicked != null && btnClicked != '' && btnClicked == 'RemoveUnit') {
            if (boxNumberCheck.Status == 'Close') {
                responseMsg = "Warning: The Box Status Must Be open To remove the unit.";
            } else {
                var boxHistorytableInsertObject = {};
                boxHistorytableInsertObject.BoxNumber = BoxObject.$get({
                    BoxNumber: boxNumber
                });
                boxHistorytableInsertObject.ActionUser = userId;
                boxHistorytableInsertObject.Action = btnClicked;
                boxHistorytableInsertObject.ActionDate = new Date();
                if (BoxInsertObject.$find({
                        UnitKey: unitNumber
                    })) {
                    boxHistorytableInsertObject.BoxContentTrackingNumber = unitNumber;
                    var newHistoryEntity = new BoxHistoryObject(boxHistorytableInsertObject);
                    newHistoryEntity.$save();
                } else {
                    responseMsg = "Unit Number is not available ";
                }
                var boxInsertObject = BoxInsertObject.$find({
                    UnitKey: unitNumber
                });
                if (boxInsertObject != null) {
                    boxInsertObject.$discard();
                    responseMsg = "Unit Successfully Removed";
                } else {
                    responseMsg = "Unit Number is not available";
                }
                }
        } else {
            responseMsg = "Warning: The Unit Number is Not Existed. ";
        }
        $.response.setBody(JSON.stringify(responseMsg));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}