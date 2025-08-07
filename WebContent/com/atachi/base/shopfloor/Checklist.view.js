sap.ui.jsview("com.atachi.base.shopfloor.Checklist", {
    		getControllerName: function() {
    			return "com.atachi.base.shopfloor.Checklist";
    		},
	    createContent: function(oController) {
	        unitNumberTF = sap.ui.getCore().byId("checkListCommentId");
	        if (unitNumberTF === undefined) unitNumberTF = new sap.ui.commons.TextField({
	            id: 'checkListCommentId',
	            tooltip: 'Comments Area'
	        }); 
	        
	        var unitNumberTFLabel = new sap.ui.commons.Label({
	            text: "Unit Number :"
	        });
	        
	        var SP_CheckListModel = new sap.ui.model.json.JSONModel();
	        var checkBoxListArray 	= [];
	        var checkListItemsList 	= null;
	        var ChildLotNumber 		= null;
	        var checkListArray 		= [];
	        var childLotArray 		= [];
	        var childFlag 			= false;
	        
	        // this variable is use to create button for Search Check Lists.
	        var getUnitButton = new sap.ui.commons.Button({
	            text: "Search Check Lists",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: function() {
	                serializeLot();
	             
	                var viewData = {};
	                viewData.EntityName = "RuntimeUnitStatus";
	                viewData.Condition = [{
	                    ColumnName: "Status",
	                    Value: ["UNIT_STARTED"],
	                    ConType: "or"
	                }];
	                viewData.Match = {
	                    CurrentOperationName: SHOPFLOOR_OPERATION_NAME,
	                    UnitKey: {
	                        UnitNumber: unitNumberTF.getValue()
	                    }
	                };
	                viewData.OrderBy = [{
	                    ColumnName: "UnitKey.UnitKey",
	                    Desc: false
	                }];
	                viewData.Projection = UNIT_STATUS_PROJECTION;
	                viewData.schemaName = schemaPackName;
	                viewData.cdsName    = cdsName;
	                
	                $.ajax({
	                    type		: "POST",
	                    url			: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
	                    contentType	: "application/json",
	                    data		: JSON.stringify(viewData),
	                    dataType	: "json",
	                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
	                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
	                    success		: function(data) {
	                        if (data != null && data.length > 0) {
	                            childLotArray[childLotArray.length] = data[0].UnitKey.UnitKey;
	                            console.log("Check", data[0]);
	                            SP_CheckListModel.setData(data[0]);
	                            sap.ui.getCore().setModel(SP_CheckListModel, "SP_CheckListModel");
	                            checkListItemNameCombo.removeAllItems();
	                            singleCheckListComboModel = new sap.ui.model.json.JSONModel();
	                            var viewConfigurationData = {};
	                            viewConfigurationData.EntityName = "ConfigurationValues";
	                            viewConfigurationData.Condition = [{
	                                ColumnName: "ConfigurationName",
	                                Value: CONFIGURATION_NAME
	                            }, {
	                                ColumnName: "ConfigurationAttribute.AttributeName",
	                                Value: "CheckList"
	                            }, {
	                                ColumnName: "EntityName",
	                                Value: SHOPFLOOR_OPERATION_NAME
	                            }];
	                            viewConfigurationData.Projection = {
	                                AttributeValues: true
	                            };
	                            
	                            viewConfigurationData.schemaName = schemaPackName;
	                            viewConfigurationData.cdsName    = cdsName;
	                            
	                            $.ajax({
	                                type		: "POST",
	                                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                                contentType	: "application/json",
	                                data		: JSON.stringify(viewConfigurationData),
	                                dataType	: "json",
	                                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
	                                complete: function(data) {sap.ui.core.BusyIndicator.hide();},
	                                success: function(dataresponse) {
	                                    var results = dataresponse;
	                                    if (results != null && results.length > 0) {
	                                        for (var index = 0; index < results.length; index++) {
	                                            var checkListString = results[index].AttributeValues;
	                                            var checklistArray = checkListString.split(";");
	                                            console.log("checklistArray..", checklistArray);
	                                            checkListItemNameCombo.addItem(new sap.ui.core.ListItem({
	                                                text: "Please Select"
	                                            }));
	                                            for (var indexInner = 0; indexInner < checklistArray.length; indexInner++) {
	                                                if (checklistArray[indexInner]) checkListItemNameCombo.addItem(new sap.ui.core.ListItem({
	                                                    text: checklistArray[indexInner]
	                                                }));
	                                            }
	                                        }
	                                    }
	                                    console.log("SP_CheckListModel", SP_CheckListModel);
	                                    console.log("singleCheckListComboModel", singleCheckListComboModel);
	                                    try {
	                                        checkListItemNameCombo.fireChange();
	                                    } catch (exception) {
	                                        console.log("Ignore this Message=" + exception.message);
	                                    }
	                                },
	                                error: function(response) {
	                                    console.log("Request Failed==>", response);
	                                    if (response.responseText.indexOf('<html>') == -1)
	                                    	serverResponse.setText(JSON.stringify(response.responseText));
	                                    else serverResponse.setText("Invalid Service Name");
	                                }
	                            });
	                        } else {
	                            serverResponse.setText("Empty/Invalid UnitNumber not allowed!");
	                            orderNumberTV.setText("");
	                            orderItemNumberTV.setText("");
	                            checkListItemNameCombo.removeAllItems();
	                            checkListDataItemLayout.removeAllRows();
	                        }
	                    },
	                    error: function(response) {
	                        console.log("Request Failed==>", response);
	                        if (response.responseText.indexOf('<html>') == -1) 
	                        	serverResponse.setText(JSON.stringify(response.responseText));
	                        else serverResponse.setText("Invalid Service Name");
	                    }
	                });
	            }
	        });
	        var childLotModel = new sap.ui.model.json.JSONModel();
	
	        function serializeLot() {
	            var lotSplit = {};
	            lotSplit.EntityName = "LotContents";
	            var unitNumber = unitNumberTF.getValue();
	            if (unitNumber != null)
	                if (unitNumber.split("_").length > 1) lotSplit.Match = {
	                    UnitKey: {
	                        UnitNumber: unitNumber
	                    }
	                };
	                else lotSplit.Match = {
	                    Ancestor: unitNumber
	                };
	            lotSplit.Projection = {
	                UnitKey: {
	                    UnitNumber: true
	                },
	                ChildLotNumber: true
	            };
	            lotSplit.schemaName = schemaPackName;
	            lotSplit.cdsName    = cdsName;
	            
	            $.ajax({
	                type: "POST",
	                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
	                contentType: "application/json",
	                data: JSON.stringify(lotSplit),
	                dataType: "json",
	                beforeSend: function(data) {
	                    sap.ui.core.BusyIndicator.show(0);
	                },
	                complete: function(data) {
	                    sap.ui.core.BusyIndicator.hide();
	                },
	                success: function(unitDatavalue) {
	                    if (unitDatavalue.length > 1) {
	                        lotDialog.open();
	                    }
	                    var checkBox = [];
	                    for (var index = 0; index < unitDatavalue.length; index++) {
	                        checkBox[index] = new sap.ui.commons.CheckBox({
	                            text: unitDatavalue[index].ChildLotNumber,
	                            change: childlotCheckboxClick
	                        });
	                    }
	                    for (var indexInner = 0; indexInner < unitDatavalue.length; indexInner = indexInner + 3) {
	                        childLotDataItemLayout.createRow(checkBox[indexInner], checkBox[indexInner + 1], checkBox[indexInner + 2]);
	                    }
	                }
	            });
	        }
	        var lotDialog = new sap.ui.commons.Dialog();
	        lotDialog.setKeepInWindow(true);
	        lotDialog.setTitle("Serialize Lot");
	        lotDialog.setWidth("700px");
	        lotDialog.setHeight("400px");
	        var buttonClose = new sap.ui.commons.Button({
	            text: "Close",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: closeDialog
	        });
	        lotDialog.addButton(buttonClose);
	        var lotDialogLayout = new sap.ui.commons.layout.MatrixLayout({
	            layoutFixed: true,
	            width: '650px',
	        });
	        var childLotDataItemLayout = new sap.ui.commons.layout.MatrixLayout({
	            layoutFixed: true,
	            width: '700px',
	            columns: 3,
	            widths: ['200px', '200px', '200px']
	        });
	        var childLotCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	        childLotCellMLC.setColSpan(2);
	        childLotCellMLC.addContent(childLotDataItemLayout);
	        lotDialogLayout.createRow(childLotCellMLC);
	        lotDialog.addContent(lotDialogLayout);
	
	        function childlotCheckboxClick(event) {
	            childFlag = true;
	            var data = {};
	            var attrNameValue = event.getSource().getChecked();
	            var childLotKey = event.getSource().getText();
	            console.log("attrNameValue", attrNameValue);
	            if (attrNameValue == true) {
	                console.log("childLotKey", childLotKey);
	                var unitData = {};
	                unitData.EntityName = "Unit";
	                unitData.Condition = [{
	                    ColumnName: "UnitNumber",
	                    Value: childLotKey
	                }];
	                unitData.Projection = {
	                    UnitKey: true
	                };
	                unitData.schemaName = schemaPackName;
	                unitData.cdsName    = cdsName;
	                
	                $.ajax({
	                    type: "POST",
	                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                    contentType: "application/json",
	                    data: JSON.stringify(unitData),
	                    dataType: "json",
	                    beforeSend: function(data) {
	                        sap.ui.core.BusyIndicator.show(0);
	                    },
	                    complete: function(data) {
	                        sap.ui.core.BusyIndicator.hide();
	                    },
	                    success: function(unitDatavalue) {
	                        childLotArray[childLotArray.length] = unitDatavalue[0].UnitKey;
	                        console.log("childLotArray--", childLotArray);
	                    },
	                    error: function(response) {
	                        console.log("Request Failed==>", response);
	                        if (response.responseText.indexOf('<html>') == -1) 
	                        	commentResponse.setText(JSON.stringify(response.responseText));
	                        else commentResponse.setText("Invalid Service Name");
	                    },
	                });
	            } else {
	                var unitData = {};
	                unitData.EntityName = "Unit";
	                unitData.Condition = [{
	                    ColumnName: "UnitNumber",
	                    Value: childLotKey
	                }];
	                unitData.Projection = {
	                    UnitKey: true
	                };
	                unitData.schemaName = schemaPackName;
	                unitData.cdsName    = cdsName;
	                
	                $.ajax({
	                    type: "POST",
	                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                    contentType: "application/json",
	                    data: JSON.stringify(unitData),
	                    dataType: "json",
	                    beforeSend: function(data) {
	                        sap.ui.core.BusyIndicator.show(0);
	                    },
	                    complete: function(data) {
	                        sap.ui.core.BusyIndicator.hide();
	                    },
	                    success: function(unitDatavalue) {
	                        for (var index = 0; index < childLotArray.length; index++) {
	                            if (childLotArray[index] == unitDatavalue[0].UnitKey) {
	                                childLotArray.splice(index, 1);
	                            }
	                        }
	                        console.log("childLot_SplitArray--", childLotArray);
	                    },
	                    error: function(response) {
	                        console.log("Request Failed==>", response);
	                        if (response.responseText.indexOf('<html>') == -1) 
	                        	commentResponse.setText(JSON.stringify(response.responseText));
	                        else commentResponse.setText("Invalid Service Name");
	                    },
	                });
	            }
	        }
	                  
	        var cleanButton = new sap.ui.commons.Button({
	            text: "Clear Check List",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: function() {
	                Input();
	                unchecked();
	            }
	        });
	        
	        function unchecked() {
	            serverResponse.setText("");
	            for (var index = 0; index < checkBoxListArray.length; index++) {
	                if (checkBoxListArray[index].getChecked()) {
	                    checkBoxListArray[index].setChecked(false);
	                    checkBoxListArray[index].fireChange();
	                    serverResponse.setText("please select the one Checklist.");
	                }
	                serverResponse.setText("All the check boxes unchecked.");
	            }
	        }
	        
	        function Input() {
	            var check = checkListItemNameCombo.getValue();
	            if (check == "") {
	                check_flag = true;
	                checkListItemNameCombo.setValueState(sap.ui.core.ValueState.Accept);
	                mbox("INFORMATION", "Checklist", "please select the one Checklist");
	                return false;
	            }
	            return true;
	        }
	        
	        var checkListDialog = new sap.ui.commons.Dialog({
	            modal: true
	        });
	        checkListDialog.setKeepInWindow(true);
	        checkListDialog.setWidth("500px");
	        checkListDialog.setHeight("300px");
	        checkListDialog.setAutoClose(false);
	        checkListDialog.setDefaultButton(buttonClose);
	        
	        var checkListDialogLayout = new sap.ui.commons.layout.MatrixLayout({
	            layoutFixed: true,
	            width: '490px',
	            columns: 3,
	            widths: ['150px', '160px', '180px']
	        });
	        
	        checkListDialog.addContent(checkListDialogLayout);
	
	        function closeDialog(oControlEvent) {
	            console.log("DELETED");
	            childLotDataItemLayout.removeAllRows();
	            oControlEvent.getSource().getParent().close();
	        }
	        var cmtText = new sap.ui.commons.TextArea({
	            tooltip: 'Comments Area',
	            width: '450px'
	        });
	        var cmtValueText = new sap.ui.commons.TextArea({
	            tooltip: 'Overall Comments',
	            width: '450px',
	            height: '150px',
	            value: 'yytuur'
	        });
	        cmtValueText.setEnabled(false);
	        
	        var saveCmt = new sap.ui.commons.Button({
	            text: "Save Comments",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: function() {
	                if (cmtText.getValue().trim() != null && cmtText.getValue().trim() != "") createComments();
	                else commentResponse.setText("Please Enter Comments");
	            }
	        });
	        
	        var cancelCmt = new sap.ui.commons.Button({
	            text: "Cancel Comments",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: function() {
	                cmtText.setValue("");
	                commentResponse.setText("");
	            }
	        });
	        var commentResponse = new sap.ui.commons.TextView({
	            tooltip: "Results"
	        });
	        var commentUnit = new sap.ui.commons.Button({
	            text: "Comments",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: function() {
	                if (unitNumberTF.getValue() != null && unitNumberTF.getValue().trim() != "") {
	                    var viewData = {};
	                    viewData.EntityName = "RuntimeUnitStatus";
	                    viewData.Match = {
	                        UnitKey: {
	                            UnitNumber: unitNumberTF.getValue()
	                        }
	                    };
	                    viewData.Projection = {
	                        UnitKey: {
	                            UnitNumber: true,
	                            UnitKey: true,
	                            OrderItemObj: {
	                                OrderItemNumber: true,
	                                OrderKey: {
	                                    OrderNumber: true
	                                }
	                            }
	                        }
	                    };
	                    viewData.schemaName = schemaPackName;
	                    viewData.cdsName    = cdsName;
	                    
	                    $.ajax({
	                        type: "POST",
	                        url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
	                        contentType: "application/json",
	                        data: JSON.stringify(viewData),
	                        dataType: "json",
	                        beforeSend: function(data) {
	                            sap.ui.core.BusyIndicator.show(0);
	                        },
	                        complete: function(data) {
	                            sap.ui.core.BusyIndicator.hide();
	                        },
	                        success: function(data) {
	                            if (data != null && data.length > 0) {
	                                console.log("aldfa;dfadfa");
	                                checkListDialogLayout.removeAllRows();
	                                checkListDialog.setTitle("Enter Your Comments");
	                                var addCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
	                                checkListDialogLayout.createRow(addCell.addContent(cmtValueText));
	                                checkListDialogLayout.createRow(addCell.addContent(cmtText));
	                                checkListDialogLayout.createRow(addCell.addContent(saveCmt));
	                                checkListDialogLayout.createRow(addCell.addContent(cancelCmt));
	                                checkListDialogLayout.createRow(addCell.addContent(commentResponse));
	                                cmtValueText.setValue("");
	                                commentResponse.setText("");
	                                checkListDialog.open();
	                                getCheckListComments();
	                            } else {
	                                serverResponse.setText("Invalid Unit Number");
	                                orderNumberTV.setText("");
	                                orderItemNumberTV.setText("");
	                                checkListItemNameCombo.removeAllItems();
	                                checkListDataItemLayout.removeAllRows();
	                            }
	                        },
	                        error: function(response) {
	                            console.log("Request Failed==>", response);
	                            if (response.responseText.indexOf('<html>') == -1) 
	                            	serverResponse.setText(JSON.stringify(response.responseText));
	                            else serverResponse.setText("Invalid Service Name");
	                        }
	                    });
	                } else
	                    mbox("ERROR", "Unit Number", "Please Enter the Unit Number");
	            }
	        });
	        
	        function createComments() {
	            var newcommentssave = cmtText.getValue().trim();
	            var contextId = CONTEXT_OBJECT.ContextId;
	            var viewData = {};
	            viewData.EntityName = "RuntimeUnitStatus";
	            viewData.Match = {
	                UnitKey: {
	                    UnitNumber: unitNumberTF.getValue()
	                }
	            };
	            viewData.Projection = {
	                UnitStatusKey: true,
	                UnitKey: {
	                    UnitKey: true
	                }
	            };
	            viewData.schemaName = schemaPackName;
	            viewData.cdsName    = cdsName;
	            
	            $.ajax({
	                type: "POST",
	                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
	                contentType: "application/json",
	                data: JSON.stringify(viewData),
	                dataType: "json",
	                beforeSend: function(data) {
	                    sap.ui.core.BusyIndicator.show(0);
	                },
	                complete: function(data) {
	                    sap.ui.core.BusyIndicator.hide();
	                },
	                success: function(runtimeUnit) {
	                    var commentsData = {};
	                    var createJSONData = {};
	                    commentsData.UnitKey = runtimeUnit[0].UnitKey.UnitKey;
	                    commentsData.Comment = newcommentssave;
	                    commentsData.ContextObj = contextId;
	                    commentsData.ContextSpecific = "true";
	                    commentsData.CollectedAt = "CheckList"; 
	                    createJSONData.JSONEntityData = commentsData;
	                    
	                    createJSONData.schemaName = schemaPackName;
	                    createJSONData.cdsName    = cdsName;
	                    
	                    $.ajax({
	                        type: "POST",
	                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateComments.xsjs",
	                        contentType: "application/json",
	                        data: JSON.stringify(createJSONData),
	                        dataType: "json",
	                        beforeSend: function(data) {
	                            sap.ui.core.BusyIndicator.show(0);
	                        },
	                        complete: function(data) {
	                            sap.ui.core.BusyIndicator.hide();
	                        },
	                        success: function(data) {
	                            var enteredcomment = cmtValueText.getValue();
	                            var append = sessionUserId.toString() + " [" + data + "]" + ": " + newcommentssave + "\n";
	                            cmtValueText.setValue(append + "\n" + enteredcomment);
	                            commentResponse.setText("Comments Sucessfully Saved");
	                            cmtText.setValue("");
	                        },
	                        error: function(response) {
	                            console.log("Request Failed==>", response);
	                            if (response.responseText.indexOf('<html>') == -1) 
	                            	commentResponse.setText(JSON.stringify(response.responseText));
	                            else commentResponse.setText("Please enter Valid UnitNumber");
	                        },
	                    });
	                },
	                error: function(response) {
	                    console.log("Request Failed==>", response);
	                    if (response.responseText.indexOf('<html>') == -1) 
	                    	commentResponse.setText(JSON.stringify(response.responseText));
	                    else commentResponse.setText("Please enter valid UnitNumber");
	                },
	            });
	        }
	        
	        
	        // this function is use to get check list Comments.
	        function getCheckListComments() {
	            var unitNumber = unitNumberTF.getValue();
	            var unitKey;
	            var viewData = {};
	            viewData.EntityName = "RuntimeUnitStatus";
	            viewData.Match = {
	                UnitKey: {
	                    UnitNumber: unitNumber
	                }
	            };
	            viewData.Projection = {
	                UnitKey: {
	                    UnitKey: true
	                }
	            };
	            viewData.schemaName = schemaPackName;
	            viewData.cdsName    = cdsName;

	            $.ajax({
	                type: "POST",
	                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
	                contentType: "application/json",
	                data: JSON.stringify(viewData),
	                dataType: "json",
	                beforeSend: function(data) {
	                    sap.ui.core.BusyIndicator.show(0);
	                },
	                complete: function(data) {
	                    sap.ui.core.BusyIndicator.hide();
	                },
	                success: function(data) {
	                    if (data.length > 0) {
	                        unitKey = data[0].UnitKey.UnitKey;
	                        console.log("unitkey", unitKey);
	                        cmtValueText.setValue("");
	                        var viewData1 = {}; 
	                        viewData1.EntityName = "Comments";
	                        viewData1.Condition = [{
	                            ColumnName: "UnitKey.UnitKey",
	                            Value: unitKey
	                        }, {
	                            ColumnName: "CollectedAt",
	                            Value: 'CheckList'
	                        }];
	                        viewData1.Projection = {
	                            Comment: true,
	                            CreationTime: true,
	                            ContextObj: {
	                                EmployeeName: true
	                            }
	                        };
	                        viewData1.schemaName = schemaPackName;
	                        viewData1.cdsName    = cdsName;

	                        $.ajax({
	                            type: "POST",
	                            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                            contentType: "application/json",
	                            data: JSON.stringify(viewData1),
	                            dataType: "json",
	                            beforeSend: function(data) {
	                                sap.ui.core.BusyIndicator.show(0);
	                            },
	                            complete: function(data) {
	                                sap.ui.core.BusyIndicator.hide();
	                            },
	                            success: function(finalvalue) {
	                                console.log("sample", finalvalue.length);
	                                for (var i = 0; i < finalvalue.length; i++) {
	                                    console.log("finalvalue", finalvalue);
	                                    var enteredcomment = cmtValueText.getValue();
	                                    var datevalue = finalvalue[i].CreationTime;
	                                    //var splittedValue= datevalue.split("(")[1].split(")")[0];
	                                    var splittedValue = datevalue.split("T")[0];
	                                    var creationDate = new Date(splittedValue);
	                                    console.log(creationDate);
	                                    var append = finalvalue[i].ContextObj.EmployeeName + " [" + creationDate.toDateString() + "] " + ": " + finalvalue[i].Comment + "\n";
	                                    cmtValueText.setValue(append + "\n" + enteredcomment);
	                                }
	                            },
	                            error: function(response) {
	                                console.log("Request Failed==>", response);
	                                if (response.responseText.indexOf('<html>') == -1)
	                                	commentResponse.setText(JSON.stringify(response.responseText));
	                                else commentResponse.setText("Invalid Service Name");
	                            },
	                        });
	                    } else {
	                        commentResponse.setText("No Comments Exists");
	                    }
	                },
	                error: function(response) {
	                    console.log("Request Failed==>", response);
	                    if (response.responseText.indexOf('<html>') == -1)
	                    	commentResponse.setText(JSON.stringify(response.responseText));
	                    else commentResponse.setText("Invalid Service Name");
	                },
	            });
	        }
	        var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text", "SP_CheckListModel>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
	        var orderNumberTVLabel = new sap.ui.commons.Label({
	            text: "Order Number :"
	        });
	        var orderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text", "SP_CheckListModel>/UnitKey/OrderItemObj/OrderItemNumber");
	        var orderItemNumberTVLabel = new sap.ui.commons.Label({
	            text: "Order Item Number :"
	        });
	        checkListComboTemplate = new sap.ui.core.ListItem({
	            text: "{CheckListName}"
	        });
	        var checkListItemNameLabel = new sap.ui.commons.Label({
	            text: "Select CheckList:"
	        });
	        var checkListItemNameCombo = new sap.ui.commons.DropdownBox({
	            tooltip: "CheckList Name",
	            editable: true,
	            change: function() {
	                serverResponse.setText("");
	                checkBoxListArray = [];
	                var checkListName = this.getValue();
	                var unitNumber = unitNumberTF.getValue();
	                var unitData = {};
	                unitData.EntityName = "Unit";
	                unitData.Condition = [{
	                    ColumnName: "UnitNumber",
	                    Value: unitNumber
	                }];
	                unitData.Projection = {
	                    UnitKey: true
	                };
	                unitData.schemaName = schemaPackName;
	                unitData.cdsName    = cdsName;

	                $.ajax({
	                    type: "POST",
	                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                    contentType: "application/json",
	                    data: JSON.stringify(unitData),
	                    dataType: "json",
	                    beforeSend: function(data) {
	                        sap.ui.core.BusyIndicator.show(0);
	                    },
	                    complete: function(data) {
	                        sap.ui.core.BusyIndicator.hide();
	                    },
	                    success: function(unitDatavalue) {
	                        console.log('checkListName--' + checkListName + ",unitNumber=" + unitNumber);
	                        var viewData = {};
	                        viewData.EntityName = "CheckListItems";
	                        viewData.Condition = [{
	                            ColumnName: "CheckListName",
	                            Value: checkListName
	                        }];
	                        viewData.Projection = {
	                            CheckListItemName: true
	                        };
	                        viewData.schemaName = schemaPackName;
	                        viewData.cdsName    = cdsName;
	                        
	                        $.ajax({
	                            type: "POST",
	                            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                            contentType: "application/json",
	                            data: JSON.stringify(viewData),
	                            dataType: "json",
	                            beforeSend: function(data) {
	                                sap.ui.core.BusyIndicator.show(0);
	                            },
	                            complete: function(data) {
	                                sap.ui.core.BusyIndicator.hide();
	                            },
	                            success: function(data) {
	                                checkListItemsList = data;
	                                console.log('checkListItemsList-', checkListItemsList);
	                                var viewData = {};
	                                viewData.EntityName = "CheckListData";
	                                viewData.Condition = [{
	                                    ColumnName: "CheckListName",
	                                    Value: checkListName
	                                }, {
	                                    ColumnName: "UnitKey",
	                                    Value: unitDatavalue[0].UnitKey
	                                }];
	                                viewData.Projection = {
	                                    CheckListItemName: true,
	                                    CheckListItemValue: true
	                                };
	                                viewData.schemaName = schemaPackName;
	                                viewData.cdsName    = cdsName;
	                                
	                                $.ajax({
	                                    type: "POST",
	                                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                                    contentType: "application/json",
	                                    data: JSON.stringify(viewData),
	                                    dataType: "json",
	                                    beforeSend: function(data) {
	                                        sap.ui.core.BusyIndicator.show(0);
	                                    },
	                                    complete: function(data) {
	                                        sap.ui.core.BusyIndicator.hide();
	                                    },
	                                    success: function(data) {
	                                        var checkListDataList = data;
	                                        console.log('checkListDataList-', checkListDataList);
	                                        checkListDataItemLayout.removeAllRows();
	                                        if (checkListItemsList != null) {
	                                            var flag = false;
	                                            for (var index = 0; index < checkListItemsList.length; index++) {
	                                                flag = false;
	                                                if (checkListDataList != null) {
	                                                    for (var indexInner = 0; indexInner < checkListDataList.length; indexInner++) {
	                                                        if (checkListItemsList[index].CheckListItemName == checkListDataList[indexInner].CheckListItemName) {
	                                                            var checkBox = new sap.ui.commons.CheckBox({
	                                                                text: checkListDataList[indexInner].CheckListItemName,
	                                                                checked: stringToBoolean(checkListDataList[indexInner].CheckListItemValue),
	                                                                change: CheckboxClick
	                                                            });
	                                                            checkListDataItemLayout.createRow(checkBox);
	                                                            checkBoxListArray[checkBoxListArray.length] = checkBox;
	                                                            flag = true;
	                                                        }
	                                                    }
	                                                }
	                                                if (!flag) {
	                                                    var checkBox = new sap.ui.commons.CheckBox({
	                                                        text: checkListItemsList[index].CheckListItemName,
	                                                        change: CheckboxClick
	                                                    });
	                                                    checkListDataItemLayout.createRow(checkBox);
	                                                    checkBoxListArray[checkBoxListArray.length] = checkBox;
	                                                }
	                                            }
	                                        }
	                                    },
	                                    error: function(response) {
	                                        console.log("Request Failed==>", response);
	                                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
	                                        else serverResponse.setText("Invalid UnitNumber");
	                                    }
	                                });
	                            },
	                            error: function(response) {
	                                console.log("Request Failed==>", response);
	                                if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
	                                else serverResponse.setText("Invalid UnitNumber");
	                            }
	                        });
	                    }
	                });
	            }
	        });
	        
	        // this function is use to conver string to boolean.
	        function stringToBoolean(string) {
	            switch (string.toLowerCase()) {
	                case "true":
	                case "yes":
	                case "1":
	                    return true;
	                case "false":
	                case "no":
	                case "0":
	                case null:
	                    return false;
	                default:
	                    return Boolean(string);
	            }
	        }
	        entityListTemplate = new sap.ui.core.ListItem({
	            text: "{attriTypeComboModel>CheckListItemName}"
	        });
	
	        function verifyInputField() {
	            var checkListName = checkListItemNameCombo.getValue();
	            if (checkListItemsList == null || checkListItemsList == "" || checkListItemsList == undefined || checkListItemsList == 'Please Select') {
	                serverResponse.setText("Please Select check list Name  and save");
	                return false;
	            } else if (checkListName == "") {
	                serverResponse.setText("Select CheckList");
	                return false;
	            }
	            return true;
	        }
	        // this function is use to save check list attribute.
	        var flag = true;
	        var saveButton = new sap.ui.commons.Button({
	            text: "Save",
	            style: sap.ui.commons.ButtonStyle.Accept,
	            press: function() {
	                if (childFlag) {
	                    serverResponse.setText("");
	                    console.log("flagTrue");
	                    var dataArray = [];
	                    for (var index = 0; index < checkBoxListArray.length; index++) {
	                        console.log('save button clicked', index);
	                        var data = {};
	                        var createJSONData = {};
	                        data.CheckListName = checkListItemNameCombo.getValue();
	                        data.CheckListItemName = checkBoxListArray[index].getText();
	                        data.CheckListItemValue = checkBoxListArray[index].getChecked().toString();
	                        console.log("data.CheckListItemName ::" + data.CheckListItemName);
	                        console.log("data.CheckListItemValue ::" + data.CheckListItemValue);
	                        data.ContextId = CONTEXT_OBJECT.ContextId;
	                        data.UserId = sessionUserId;
	                        createJSONData.EntityName = checkListItemNameCombo.getValue();
	                        createJSONData.UnitKeyArray = childLotArray;
	                        createJSONData.KeyData = {
	                            CheckListName: checkListItemNameCombo.getValue(),
	                            CheckListItemName: checkBoxListArray[index].getText()
	                        };
	                        createJSONData.JSONEntityData = data;
	                        dataArray[dataArray.length] = createJSONData;
	                    }
                        var schemaDetailsData ={};
                        var schemaDetails={};
                        schemaDetails.schemaDetails=schemaDetailsData
	                    dataArray[dataArray.length] = schemaDetails;
	                    
                        schemaDetailsData.schemaName = schemaPackName;
                        schemaDetailsData.cdsName = cdsName;
                        
	                    $.ajax({
	                        type: "POST",
	                        url: "/"+schemaPackName+"/xsds/shopfloor/AddorUpdateCheckListItems.xsjs",
	                        contentType: "application/json",
	                        data: JSON.stringify(dataArray),
	                        dataType: "json",
	                        beforeSend: function(data) {
	                            sap.ui.core.BusyIndicator.show(0);
	                        },
	                        complete: function(data) {
	                            sap.ui.core.BusyIndicator.hide();
	                        },
	                        success: function(response) {
	                            serverResponse.setText(response);
	                            childLotArray = [];
	                            if (response == "No Changes to Modifiy. ") {
	                                checkListArray = [];
	                            }
	                        },
	                        error: function(response) {
	                            console.log("Request Failed==>", response);
	                           
	                            serverResponse.setText("No Changes to Modify.");
	                        },
	                    });
	                } else
	                if (verifyInputField()) {
	                    serverResponse.setText("");
	                    console.log("flagFalse");
	                    var unitData = {};
	                    unitData.EntityName = "Unit";
	                    unitData.Condition = [{
	                        ColumnName: "UnitNumber",
	                        Value: unitNumberTF.getValue()
	                    }];
	                    unitData.Projection = {
	                        UnitKey: true
	                    };
	                    unitData.schemaName = schemaPackName;
	                    unitData.cdsName    = cdsName;
	                    
	                    $.ajax({
	                        type: "POST",
	                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                        contentType: "application/json",
	                        data: JSON.stringify(unitData),
	                        dataType: "json",
	                        beforeSend: function(data) {
	                            sap.ui.core.BusyIndicator.show(0);
	                        },
	                        complete: function(data) {
	                            sap.ui.core.BusyIndicator.hide();
	                        },
	                        success: function(unitDatavalue) {
	                            var dataArray = [];
	                            for (var index = 0; index < checkBoxListArray.length; index++) {
	                                console.log('save button clicked', index);
	                                var data = {};
	                                var createJSONData = {};
	                                data.CheckListName = checkListItemNameCombo.getValue();
	                                data.CheckListItemName = checkBoxListArray[index].getText();
	                                data.CheckListItemValue = checkBoxListArray[index].getChecked().toString();
	                                console.log("data.CheckListItemName ::" + data.CheckListItemName);
	                                console.log("data.CheckListItemValue ::" + data.CheckListItemValue);
	                                data.ContextId = CONTEXT_OBJECT.ContextId;
	                                data.UnitKey = unitDatavalue[0].UnitKey;
	                                data.UserId = sessionUserId;
	                                createJSONData.EntityName = checkListItemNameCombo.getValue();
	                                createJSONData.KeyData = {
	                                    CheckListName: checkListItemNameCombo.getValue(),
	                                    UnitKey: unitDatavalue[0].UnitKey,
	                                    CheckListItemName: checkBoxListArray[index].getText()
	                                };
	                                createJSONData.JSONEntityData = data;
	                                dataArray[dataArray.length] = createJSONData;
	                            }
	                            var schemaDetailsData ={};
	                            var schemaDetails={};
	                            schemaDetails.schemaDetails=schemaDetailsData
	    	                    dataArray[dataArray.length] = schemaDetails;
	                            
	                            schemaDetailsData.schemaName = schemaPackName;
	                            schemaDetailsData.cdsName = cdsName;
	                            
	                            $.ajax({
	                                type: "POST",
	                                url: "/"+schemaPackName+"/xsds/shopfloor/AddorUpdateCheckListItems.xsjs",
	                                contentType: "application/json",
	                                data: JSON.stringify(dataArray),
	                                dataType: "json",
	                                beforeSend: function(data) {
	                                    sap.ui.core.BusyIndicator.show(0);
	                                },
	                                complete: function(data) {
	                                    sap.ui.core.BusyIndicator.hide();
	                                },
	                                success: function(response) {
	                                    serverResponse.setText(response);
	                                    childLotArray = [];
	                                    if (response == "No Changes to Modifiy. ") {
	                                        checkListArray = [];
	                                    }
	                                },
	                                error: function(response) {
	                                    serverResponse.setText("Please Select Check Box and Save");
	                                },
	                            });
	                        },
	                        error: function(response) {
	                            console.log("Request Failed==>", response);
	                            if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
	                            else serverResponse.setText("Invalid Service Name");
	                        },
	                    });
	                }
	            }
	        });
	        var serverResponse = new sap.ui.commons.TextView({
	            design: sap.ui.commons.TextViewDesign.H5
	        });
	        
	        var checkListDataItemLayout = new sap.ui.commons.layout.MatrixLayout({
	            layoutFixed: true,
	            width: '1200px',
	            columns: 2,
	            widths: ['600px', '600px']
	        });
	        
	        function CheckboxClick(event) {
	            var data = {};
	           
	            var attrName = event.getSource().getText();
	            var value = event.getSource().getChecked();
	            data.KeyValue = attrName;
	            data.Value = value;
	          
	        }
	        
	        clearallFields();
	        
	        function clearallFields() {
	            unitNumberTF.setValue("");
	            orderNumberTV.setText("");
	            orderItemNumberTV.setText("");
	            checkListItemNameCombo.removeAllItems();
	            serverResponse.setText("");
	            SP_CheckListModel.setData("");
	            sap.ui.getCore().setModel(SP_CheckListModel, "SP_CheckListModel");
	        }
	        
	        var layout = new sap.ui.commons.layout.MatrixLayout({
	            layoutFixed: true,
	            width: '1070px',
	            columns: 8,
	            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
	        });
	        layout.createRow(unitNumberTFLabel, unitNumberTF, getUnitButton, commentUnit);
	        layout.createRow(orderNumberTVLabel, orderNumberTV, orderItemNumberTVLabel, orderItemNumberTV);
	        layout.createRow(checkListItemNameLabel, checkListItemNameCombo);
	        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	        serverResponseMLC.setColSpan(8);
	        serverResponseMLC.addContent(checkListDataItemLayout);
	        serverResponseMLC.addContent(serverResponse);
	        layout.createRow(serverResponseMLC);
	        layout.createRow(saveButton, cleanButton);
	        return layout;
	    }
   });