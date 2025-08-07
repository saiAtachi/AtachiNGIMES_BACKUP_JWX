var counter = 0;
var IdsetTimeout = null;
var setInterval = null;
sap.ui.controller("com.atachi.base.simulation.simulation_modification", {
    createBom: function() { //Starting the controller
        var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
        var serverResponseTV = sap.ui.getCore().byId("Bom_serverResponseTV");
        var contextData = {};
        contextData.StartDate = getDate();
        contextData.sessionUser = "admin";
        var createJSONData = {};
        console.log("enter" + enteredText);
        /*  if(enteredText==""||enteredText==null)
          	enteredText=50;*/
        /* for(var i=0;i<parseInt(enteredText);i++)
         {*/
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "WorkflowDetails";
        oAttributeMapData.Projection = {
            TargetOperationName: true
        };
        oAttributeMapData.Condition = [{
            ColumnName: "WorkflowName",
            Value: CONTEXT_OBJECT.WorkFlowName
        }, {
            ColumnName: "SourceOperationName",
            Value: "Start"
        }];
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(datas) {
                console.log("tar", datas[0].TargetOperationName);
                contextData.firstOperationName = datas[0].TargetOperationName;
                contextData.ContextId = CONTEXT_OBJECT.ContextId;
                contextData.enteredText = parseInt(enteredText);
                createJSONData.JSONEntityData = contextData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/Test.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(datavalue) {
                        //   counter=counter+1;
                        //thread1(createJSONData,serverResponseTV);
                        serverResponseTV.setText("created", datavalue);
                    },
                    error: function(response) {
                        if (response.responseText.indexOf('<html>') == -1) {
                            //		counter=counter+1;
                            //			thread1(createJSONData,serverResponseTV);
                            console.log("Not Ok");
                            //console.log("Request Failed==>",response);
                            serverResponseTV.setText(JSON.stringify(response));
                        } else serverResponseTV.setText("Invalid Service Name");
                    },
                });
                //thread1(createJSONData,serverResponseTV);
                //console.log("Inside");
            },
            error: function(response) {
                console.log("tar123");
                contextData.firstOperationName = null;
                createJSONData.JSONEntityData = contextData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/Test.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        serverResponseTV.setText("created");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                        else serverResponseTV.setText("Invalid Service Name");
                    },
                });
            }
        });
        //   }
    },
    multipleunitCheck: function() {
        var enteredText = sap.ui.getCore().byId("unitStatus_enteredTextValue").getValue();
        var viewData = {};
        viewData.EntityName = "RuntimeUnitStatus";
        viewData.Condition = [{
            ColumnName: "Status",
            Value: "UNIT_QUEUED",
            ConType: "and"
        }, {
            ColumnName: "CurrentOperationName",
            Value: "Receiving"
        }];
        viewData.Projection = {
            UnitKey: {
                UnitNumber: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                for (var i = 0; i < parseInt(enteredText); i++) {
                    //	unitNumber.addItem(new sap.ui.core.ListItem({text: runtimeUnit[i].UnitKey.UnitNumber}));
                    var oResult = sap.ui.getCore().byId("Bom_serverResponseTV");
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Match = {
                        UnitKey: {
                            UnitNumber: runtimeUnit[i].UnitKey.UnitNumber
                        }
                    };
                    viewData.Projection = {
                        UnitStatusKey: true,
                        UnitKey: {
                            UnitKey: true
                        }
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/TestStandardActionsService.xsjs?";
                            aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnitFailure');
                            aUrl1 = addURLParams(aUrl1, 'unitKey', runtimeUnit[0].UnitStatusKey);
                            aUrl1 = addURLParams(aUrl1, 'ESignature', true);
                            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
                            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                            aUrl1 = addURLParams(aUrl1, 'workFlowName', CONTEXT_OBJECT.WorkFlowName);
                            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                            //aUrl1 = addURLParams(aUrl1, 'completionReason',"Pass");
                            var defectvalue = "DEFECTCODE" + getRandomInt(1, 5);
                            aUrl1 = addURLParams(aUrl1, 'defectReason', defectvalue);
                            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                            $.ajax({
                                url: aUrl1,
                                method: 'GET',
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(myTxt) {
                                    if (myTxt == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        console.log("Unit Completed");
                                        oResult.setText(myTxt);
                                        //addUnitNumber();
                                    }
                                },
                                error: function(jqXHR, textStatus, errorThrown) {
                                    if (jqXHR.responseText == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        oResult.setText(jqXHR.responseText);
                                    }
                                }
                            });
                        }
                    });
                }
            }
        });
    },
    multipleunitCheckwithpass: function() {
        var enteredText = sap.ui.getCore().byId("multi_enteredTextValue").getValue();
        var viewData = {};
        viewData.EntityName = "RuntimeUnitStatus";
        viewData.Condition = [{
            ColumnName: "Status",
            Value: "UNIT_QUEUED",
            ConType: "and"
        }, {
            ColumnName: "CurrentOperationName",
            Value: "Receiving"
        }];
        viewData.Projection = {
            UnitKey: {
                UnitNumber: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                for (var i = 0; i < parseInt(enteredText); i++) {
                    var oResult = sap.ui.getCore().byId("Bom_serverResponseTV");
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Match = {
                        UnitKey: {
                            UnitNumber: runtimeUnit[i].UnitKey.UnitNumber
                        }
                    };
                    viewData.Projection = {
                        UnitStatusKey: true,
                        UnitKey: {
                            UnitKey: true
                        }
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/TestStandardActionsService.xsjs?";
                            aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
                            aUrl1 = addURLParams(aUrl1, 'unitKey', runtimeUnit[0].UnitStatusKey);
                            aUrl1 = addURLParams(aUrl1, 'ESignature', true);
                            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
                            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                            aUrl1 = addURLParams(aUrl1, 'workFlowName', CONTEXT_OBJECT.WorkFlowName);
                            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                            aUrl1 = addURLParams(aUrl1, 'completionReason', "Pass");
                            aUrl1 = addURLParams(aUrl1, 'defectReason', "QUANTITY FINISHED");
                            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                            $.ajax({
                                url: aUrl1,
                                method: 'GET',
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(myTxt) {
                                    if (myTxt == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        console.log("Unit Completed");
                                        oResult.setText(myTxt);
                                        //addUnitNumber();
                                    }
                                },
                                error: function(jqXHR, textStatus, errorThrown) {
                                    if (jqXHR.responseText == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        oResult.setText(jqXHR.responseText);
                                    }
                                }
                            });
                        }
                    });
                }
            }
        });
    },
    deleteBom: function() {
        var workOrder = sap.ui.getCore().byId("Order_BomStatus").getValue();
        // console.log(BomName,BomRevision);
        var aUrl = 'com/atachi/base/core/services/test.xsjs?';
        var oResult = sap.ui.getCore().byId("Bom_serverResponseTV");
        aUrl = addURLParams(aUrl, 'cmd', 'deleteBom');
        $.get(capaService + "/workOrderselect(workOrderNameParam='" + workOrder + "')", function(value) {
            console.log("value", value);
            var datavalues = value.d.results;
            //var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
            for (var index = 0; index < datavalues.length; index++) {
                aUrl = addURLParams(aUrl, 'UnitKey', datavalues[index].UnitKey);
                aUrl = addURLParams(aUrl, 'OrderItemKey', datavalues[index].OrderItemKey);
                aUrl = addURLParams(aUrl, 'OrderKey', datavalues[index].OrderKey);
                aUrl = addURLParams(aUrl, 'PartName', datavalues[index].PartName);
                aUrl = addURLParams(aUrl, 'PartRevision', datavalues[index].PartRevision);
                aUrl = addURLParams(aUrl, 'schemaName', schemaPackName);
                aUrl = addURLParams(aUrl, 'cdsName', cdsName);
                $.ajax({
                    url: aUrl,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        console.log("sample1");
                        if (myTxt == undefined) {
                            oResult.setText('undefined value from server');
                        } else {
                            console.log("FinalValue" + myTxt);
                            oResult.setText("FinalValue" + myTxt);
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        console.log("FinalValue1");
                        if (jqXHR.responseText == undefined) {
                            oResult.setText('undefined value from server');
                        } else {
                            oResult.setText(jqXHR.responseText);
                        }
                    }
                });
            }
        });
    },
    createMultipleBom: function() { //Starting the controller
        //var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
        var serverResponseTV = sap.ui.getCore().byId("Thread_serverResponseTV");
        var contextData = {};
        contextData.StartDate = getDate();
        contextData.sessionUser = "admin";
        var createJSONData = {};
        // console.log("enter"+enteredText);  
        for (var i = 0; i < 40; i++) {
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "WorkflowDetails";
            oAttributeMapData.Projection = {
                TargetOperationName: true
            };
            oAttributeMapData.Condition = [{
                ColumnName: "WorkflowName",
                Value: "Laptop"
            }, {
                ColumnName: "SourceOperationName",
                Value: "Start"
            }];
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("tar", data[0].TargetOperationName);
                    contextData.firstOperationName = data[0].TargetOperationName;
                    createJSONData.JSONEntityData = contextData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/Test.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            serverResponseTV.setText("created");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                            else serverResponseTV.setText("Invalid Service Name");
                        },
                    });
                },
                error: function(response) {
                    console.log("tar123");
                    contextData.firstOperationName = null;
                    createJSONData.JSONEntityData = contextData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/Test.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            serverResponseTV.setText("created");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                            else serverResponseTV.setText("Invalid Service Name");
                        },
                    });
                }
            });
        }
    },
    multipleunitCheckwith: function() {
        //var enteredText = sap.ui.getCore().byId("unitStatus_enteredTextValue").getValue();
        var viewData = {};
        viewData.EntityName = "RuntimeUnitStatus";
        viewData.Condition = [{
            ColumnName: "Status",
            Value: "UNIT_QUEUED",
            ConType: "and"
        }, {
            ColumnName: "CurrentOperationName",
            Value: "Receiving"
        }];
        viewData.Projection = {
            UnitKey: {
                UnitNumber: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                for (var i = 0; i < 20; i++) {
                    //	unitNumber.addItem(new sap.ui.core.ListItem({text: runtimeUnit[i].UnitKey.UnitNumber}));
                    var oResult = sap.ui.getCore().byId("Thread_serverResponseTV");
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Match = {
                        UnitKey: {
                            UnitNumber: runtimeUnit[i].UnitKey.UnitNumber
                        }
                    };
                    viewData.Projection = {
                        UnitStatusKey: true,
                        UnitKey: {
                            UnitKey: true
                        }
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/TestStandardActionsService.xsjs?";
                            aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnitFailure');
                            aUrl1 = addURLParams(aUrl1, 'unitKey', runtimeUnit[0].UnitStatusKey);
                            aUrl1 = addURLParams(aUrl1, 'ESignature', true);
                            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
                            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                            aUrl1 = addURLParams(aUrl1, 'workFlowName', CONTEXT_OBJECT.WorkFlowName);
                            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                            //aUrl1 = addURLParams(aUrl1, 'completionReason',"Pass");
                            var defectvalue = "DEFECTCODE" + getRandomInt(1, 5);
                            aUrl1 = addURLParams(aUrl1, 'defectReason', defectvalue);
                            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                            $.ajax({
                                url: aUrl1,
                                method: 'GET',
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(myTxt) {
                                    if (myTxt == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        console.log("Unit Completed");
                                        oResult.setText(myTxt);
                                        //								addUnitNumber();
                                    }
                                },
                                error: function(jqXHR, textStatus, errorThrown) {
                                    if (jqXHR.responseText == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        oResult.setText(jqXHR.responseText);
                                    }
                                }
                            });
                        }
                    });
                }
            }
        });
    },
    multipleunitCheckwithpassthread: function() {
        //	  var enteredText = sap.ui.getCore().byId("multi_enteredTextValue").getValue();
        var viewData = {};
        viewData.EntityName = "RuntimeUnitStatus";
        viewData.Condition = [{
            ColumnName: "Status",
            Value: "UNIT_QUEUED",
            ConType: "and"
        }, {
            ColumnName: "CurrentOperationName",
            Value: "Receiving"
        }];
        viewData.Projection = {
            UnitKey: {
                UnitNumber: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                for (var i = 0; i < 20; i++) {
                    var oResult = sap.ui.getCore().byId("Thread_serverResponseTV");
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Match = {
                        UnitKey: {
                            UnitNumber: runtimeUnit[i].UnitKey.UnitNumber
                        }
                    };
                    viewData.Projection = {
                        UnitStatusKey: true,
                        UnitKey: {
                            UnitKey: true
                        }
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/TestStandardActionsService.xsjs?";
                            aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
                            aUrl1 = addURLParams(aUrl1, 'unitKey', runtimeUnit[0].UnitStatusKey);
                            aUrl1 = addURLParams(aUrl1, 'ESignature', true);
                            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
                            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                            aUrl1 = addURLParams(aUrl1, 'workFlowName', CONTEXT_OBJECT.WorkFlowName);
                            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                            aUrl1 = addURLParams(aUrl1, 'completionReason', "Pass");
                            aUrl1 = addURLParams(aUrl1, 'defectReason', "QUANTITY FINISHED");
                            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                            $.ajax({
                                url: aUrl1,
                                method: 'GET',
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(myTxt) {
                                    if (myTxt == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        console.log("Unit Completed");
                                        oResult.setText(myTxt);
                                        //	addUnitNumber();
                                    }
                                },
                                error: function(jqXHR, textStatus, errorThrown) {
                                    if (jqXHR.responseText == undefined) {
                                        oResult.setText('undefined value from server');
                                    } else {
                                        oResult.setText(jqXHR.responseText);
                                    }
                                }
                            });
                        }
                    });
                }
            }
        });
        /*    var unitStatusModel        =  new sap.ui.model.json.JSONModel(); 
            $.get(capaService+ "/getUnitsvaluestarted",
            function(value){
            var datavalues=value.d.results;
            var enteredText = 50;
             for (var index = 0; index < parseInt(enteredText); index++){       
               var unitNumber = datavalues[index].UnitKey;
              console.log("unitNumber"+unitNumber);
              var oResult = sap.ui.getCore().byId("Thread_serverResponseTV");
              var aUrl1 = 'com/atachi/base/core/services/test.xsjs?';     
              aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
              aUrl1 = addURLParams(aUrl1, 'UnitNumber', unitNumber);     
              $.ajax({url: aUrl1, method: 'GET',
              success: function(myTxt) {

             if (myTxt == undefined) {
               oResult.setText('undefined value from server');
             } else {
              oResult.setText(index+"count"+myTxt);
             }
           }, error: function(jqXHR, textStatus, errorThrown) {
             if (jqXHR.responseText == undefined) {
               oResult.setText('undefined value from server');
             } else {
               oResult.setText(jqXHR.responseText);
             }
           }});   
                  }
            },"json");*/
    },
    unitCheck: function() {
        var unitNumber = sap.ui.getCore().byId("UnitCheck_UnitStatus").getValue();
        var oResult = sap.ui.getCore().byId("Bom_serverResponseTV");
        var viewData = {};
        viewData.EntityName = "RuntimeUnitStatus";
        viewData.Match = {
            UnitKey: {
                UnitNumber: unitNumber
            }
        };
        viewData.Projection = {
            UnitStatusKey: true,
            UnitKey: {
                UnitKey: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/TestStandardActionsService.xsjs?";
                aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
                aUrl1 = addURLParams(aUrl1, 'unitKey', runtimeUnit[0].UnitStatusKey);
                aUrl1 = addURLParams(aUrl1, 'ESignature', true);
                aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
                aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
                aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
                aUrl1 = addURLParams(aUrl1, 'workFlowName', CONTEXT_OBJECT.WorkFlowName);
                aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
                aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
                aUrl1 = addURLParams(aUrl1, 'completionReason', "Pass");
                aUrl1 = addURLParams(aUrl1, 'defectReason', "QUANTITY FINISHED");
                aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
                aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
                aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
                $.ajax({
                    url: aUrl1,
                    method: 'GET',
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(myTxt) {
                        if (myTxt == undefined) {
                            oResult.setText('undefined value from server');
                        } else {
                            console.log("Unit Completed");
                            oResult.setText(myTxt);
                            addUnitNumber();
                        }
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            oResult.setText('undefined value from server');
                        } else {
                            oResult.setText(jqXHR.responseText);
                        }
                    }
                });
            }
        });
    }
});

function getDate() {
    var date = new Date();
    var month, day, dateString;
    if ((date.getMonth() + 1) <= 9) month = "0" + (date.getMonth() + 1);
    else month = date.getMonth() + 1;
    if (date.getDate() <= 9) day = "0" + (date.getDate());
    else day = date.getDate();
    dateString = month + day + date.getFullYear().toString().substr(2, 2);
    return dateString;
}

function addUnitNumber() {
    //console.log("Not");
    var unitNumber = sap.ui.getCore().byId("UnitCheck_UnitStatus");
    unitNumber.removeAllItems();
    var viewData = {};
    viewData.EntityName = "RuntimeUnitStatus";
    viewData.Condition = [{
        ColumnName: "Status",
        Value: "UNIT_QUEUED",
        ConType: "and"
    }, {
        ColumnName: "CurrentOperationName",
        Value: "Receiving"
    }];
    viewData.Projection = {
        UnitKey: {
            UnitNumber: true
        }
    };
    viewData.schemaName = schemaPackName;
    viewData.cdsName = cdsName;
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
            for (var i = 0; i < runtimeUnit.length; i++) unitNumber.addItem(new sap.ui.core.ListItem({
                text: runtimeUnit[i].UnitKey.UnitNumber
            }));
        }
    });
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}
/*function startUnit() {

	var oResult = sap.ui.getCore().byId("serverResponseTV");
	var status = unitModel.getProperty("Status",selectedRowIndex);
	
	
	if (status == "UNIT_QUEUED") {
		var aUrl1 = "/"+schemaPackName+"/xsds/shopfloor/TestStandardActionsService.xsjs?";
		aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
		aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel.getProperty("UnitStatusKey",selectedRowIndex));
		aUrl1 = addURLParams(aUrl1, 'currentOperationName',SHOPFLOOR_OPERATION_NAME);
		aUrl1 = addURLParams(aUrl1, 'ESignature',eSignUserTF.getValue());
		// Transaction related parameters
		aUrl1 = addURLParams(aUrl1, 'equipmentName',CONTEXT_OBJECT.EquipmentName);
		aUrl1 = addURLParams(aUrl1, 'operationName',CONTEXT_OBJECT.OperationName);
		aUrl1 = addURLParams(aUrl1, 'productionLine',CONTEXT_OBJECT.ProductionLineName);
		aUrl1 = addURLParams(aUrl1, 'workFlowName',CONTEXT_OBJECT.WorkFlowName);
		aUrl1 = addURLParams(aUrl1, 'factoryId',CONTEXT_OBJECT.FactoryName);
		aUrl1 = addURLParams(aUrl1, 'employeeId',sessionUserId);
		aUrl1 = addURLParams(aUrl1, 'completionReason',reasonCodeCompleteDB.getValue());
		aUrl1 = addURLParams(aUrl1, 'defectReason',defectCodeDropBox.getValue());
    	aUrl1 = addURLParams(aUrl1, 'contextId',CONTEXT_OBJECT.ContextId);
		// Transaction related parameters

		$.ajax({url : aUrl1,
					method : 'GET',
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
						if (myTxt == undefined) {
							oResult.setText('undefined value from server');
						} else {
							oResult.setText(myTxt);
							addUnitNumber();
						}
					},
					error : function(jqXHR, textStatus,errorThrown) {
						if (jqXHR.responseText == undefined) {
							oResult.setText('undefined value from server');
						} else {

							oResult.setText(jqXHR.responseText);
						}
					}
				});

	} else {
		oResult.setText("This unit in " + status
				+ " status, So this action not allowed");
	}

}*/
/*function completeUnit() {
	var oResult = sap.ui.getCore().byId("serverResponseTV");
	var status = unitModel.getProperty("Status",selectedRowIndex);
	if (status == "UNIT_STARTED") {
		var aUrl1 = "/"+schemaPackName+"/xsds/shopfloor/StandardActionsService.xsjs?";
		aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');
		aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel.getProperty("UnitStatusKey",selectedRowIndex));
		aUrl1 = addURLParams(aUrl1, 'currentOperationName',SHOPFLOOR_OPERATION_NAME);
		aUrl1 = addURLParams(aUrl1, 'completionReason',reasonCodeCompleteDB.getValue());
		aUrl1 = addURLParams(aUrl1, 'defectReason',defectCodeDropBox.getValue());
		aUrl1 = addURLParams(aUrl1, 'ESignature',eSignUserTF.getValue());
		aUrl1 = addURLParams(aUrl1, 'contextId',CONTEXT_OBJECT.ContextId);
		// Transaction related parameters

		aUrl1 = addURLParams(aUrl1, 'equipmentName',CONTEXT_OBJECT.EquipmentName);
		aUrl1 = addURLParams(aUrl1, 'operationName',CONTEXT_OBJECT.OperationName);
		aUrl1 = addURLParams(aUrl1, 'productionLine',CONTEXT_OBJECT.ProductionLineName);
		aUrl1 = addURLParams(aUrl1, 'workFlowName',CONTEXT_OBJECT.WorkFlowName);
		aUrl1 = addURLParams(aUrl1, 'factoryId',CONTEXT_OBJECT.FactoryName);
		aUrl1 = addURLParams(aUrl1, 'employeeId',sessionUserId);
		console.log("Request Url=" + aUrl1);
		$.ajax({
					url : aUrl1,
					method : 'GET',beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
						if (myTxt == undefined) {
							oResult.setText('undefined value from server');
						} else {
							oResult.setText(myTxt);
							addUnitNumber();
						}
					},
					error : function(jqXHR, textStatus,
							errorThrown) {
						if (jqXHR.responseText == undefined) {
							oResult.setText('undefined value from server');
						} else {
							oResult.setText(jqXHR.responseText);
						}
					}
				});

		}else
		{
			oResult.setText("This unit in " + status + " status, So this action not allowed");
		}

}*/
function thread1(createJSONData, serverResponseTV) {
    if (counter < 100) {
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/Test.xsjs",
            contentType: "application/json",
            data: JSON.stringify(createJSONData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(datavalue) {
                counter = counter + 1;
                thread1(createJSONData, serverResponseTV);
                serverResponseTV.setText("created", datavalue);
            },
            error: function(response) {
                if (response.responseText.indexOf('<html>') == -1) {
                    counter = counter + 1;
                    thread1(createJSONData, serverResponseTV);
                    console.log("Not Ok");
                    //console.log("Request Failed==>",response);
                    serverResponseTV.setText(JSON.stringify(response));
                } else serverResponseTV.setText("Invalid Service Name");
            },
        });
    }
    /*console.log("ok");
    console.log("counter"+counter);
    // oController.createMultipleBom();
    if(counter>100)
    {
      console.log("console.log(IdsetTimeout);",IdsetTimeout);
  	  clearTimeout(IdsetTimeout);
  	  counter=0;
    }
    else
    {   
  	  counter=counter+1;
  	  console.log("console",IdsetTimeout);
  	  //clearTimeout(IdsetTimeout);
    counter=counter+1;
    /*}
    for(var i=0;i<10;i++)
    {    
    	 IdsetTimeout=setTimeout(thread2(createJSONData,serverResponseTV),10000);
    	 clearTimeout(IdsetTimeout);
  	}*/
}

function thread2(createJSONData, serverResponseTV) {
    for (var i = 0; i < 50; i++) {
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/Test.xsjs",
            contentType: "application/json",
            data: JSON.stringify(createJSONData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(datavalue) {
                //thread1(createJSONData,serverResponseTV);
                serverResponseTV.setText("created", datavalue);
            },
            error: function(response) {
                if (response.responseText.indexOf('<html>') == -1) {
                    //thread1(createJSONData,serverResponseTV);
                    console.log("Not Ok");
                    //console.log("Request Failed==>",response);
                    serverResponseTV.setText(JSON.stringify(response));
                } else serverResponseTV.setText("Invalid Service Name");
            },
        });
        /*	  if(counter>20)
        	  {
        		  clearTimeout(IdsetTimeout);
        	  }*/
    }
}