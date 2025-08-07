var selectedRowIndex = -1;
var unitBMRModel = new sap.ui.model.json.JSONModel();
sap.ui.controller("com.atachi.base.shopfloor.ProcessBMR1", {
    intializeActions: function() {
        var unitNumberSF = sap.ui.getCore().byId("unitNumberSF");
        var bmrTable = sap.ui.getCore().byId("UnitDetailsBMR");
        bmrTable.unbindRows();
        console.log("Before loading=" + new Date());
        refreshbmrTable();
        unitNumberSF.attachSearch(function(oEvent) {
            var filterValue = oEvent.getParameter("query");
            if (filterValue != "") {
                bmrTable.unbindRows();
                refreshbmrTableWithFilter(filterValue);
            } else {
                bmrTable.unbindRows();
                refreshbmrTable();
            }
        });
        bmrTable.attachRowSelect(function(event) {
            selectedRowIndex = event.getParameter("rowContext");
            /*
             * var commentUnitid =
             * sap.ui.getCore().byId("commentUnitId");
             * commentUnitid.getEnabled(true);
             */
        });
        bmrTable.clearSelection();
    },
    startUnit: function() {
        var bmrTable = sap.ui.getCore().byId("UnitDetailsBMR");
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var status = unitBMRModel.getProperty("Status", selectedRowIndex);
        if (status == "UNIT_QUEUED") {
            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
            aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
             aUrl1 = addURLParams(aUrl1, 'Unit_Start_Allowed_Before_Part_Issue', Unit_Start_Allowed_Before_Part_Issue);
            aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel.getProperty("UnitStatusKey", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'currentOperationName', SHOPFLOOR_OPERATION_NAME);
            aUrl1 = addURLParams(aUrl1, 'ESignature', eSignUserTF.getValue());
            // Transaction related parameters
            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
            aUrl1 = addURLParams(aUrl1, 'workFlowName', unitBMRModel.getProperty("WorkFlowName", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
            aUrl1 = addURLParams(aUrl1, 'orderNumber', unitBMRModel.getProperty("OrderNumber", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
            aUrl1 = addURLParams(aUrl1, 'batchnumber', unitBMRModel.getProperty("UnitKey/UnitNumber", selectedRowIndex));
            
            $.ajax({
                url: aUrl1,
                method: 'POST',
                async: false, //rajesh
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
                        oResult.setText(myTxt);
                        refreshbmrTable();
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
        } else {
            oResult.setText("This unit in " + status + " status, So this action not allowed");
        }
    },
    completeUnit: function() {
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var status = unitBMRModel.getProperty("Status", selectedRowIndex);
        if (status == "UNIT_STARTED") {
            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
            aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');
            aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel.getProperty("UnitStatusKey", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'currentOperationName', SHOPFLOOR_OPERATION_NAME);
            aUrl1 = addURLParams(aUrl1, 'completionReason', reasonCodeCompleteDB.getValue());
            aUrl1 = addURLParams(aUrl1, 'defectReason', defectCodeDropBox.getValue());
            aUrl1 = addURLParams(aUrl1, 'ESignature', eSignUserTF.getValue());
            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
            // Transaction related parameters
            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
            aUrl1 = addURLParams(aUrl1, 'workFlowName', unitBMRModel.getProperty("WorkFlowName", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
            console.log("Request Url=" + aUrl1);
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
                        oResult.setText(myTxt);
                        refreshbmrTable();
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
        } else {
            oResult.setText("This unit in " + status + " status, So this action not allowed");
        }
    },
    holdUnit: function() {
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var status = unitBMRModel.getProperty("Status", selectedRowIndex);
        if (status == "UNIT_STARTED") {
            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
            aUrl1 = addURLParams(aUrl1, 'cmd', 'holdUnit');
            aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel.getProperty("UnitStatusKey", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'currentOperationName', SHOPFLOOR_OPERATION_NAME);
            aUrl1 = addURLParams(aUrl1, 'holdReleaseReason', reasonCodeDropBox.getValue());
            aUrl1 = addURLParams(aUrl1, 'qty', unitBMRModel.getProperty("QtyStarted", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'ESignature', eSignUserTF.getValue());
            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
            // Transaction related parameters
            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
            aUrl1 = addURLParams(aUrl1, 'workFlowName', unitBMRModel.getProperty("WorkFlowName", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
            console.log("Request Url=" + aUrl1);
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
                        oResult.setText(myTxt);
                        refreshbmrTable();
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
        } else {
            oResult.setText("This unit in " + status + " status, So this action not allowed");
        }
    },
    releaseUnit: function() {
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var status = unitBMRModel.getProperty("Status", selectedRowIndex);
        if (status == "UNIT_ON_HOLD") {
            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
            aUrl1 = addURLParams(aUrl1, 'cmd', 'releaseUnit');
            aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel.getProperty("UnitStatusKey", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'currentOperationName', SHOPFLOOR_OPERATION_NAME);
            aUrl1 = addURLParams(aUrl1, 'holdReleaseReason', reasonCodeDropBox.getValue());
            aUrl1 = addURLParams(aUrl1, 'ESignature', eSignUserTF.getValue());
            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
            // Transaction related parameters
            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
            aUrl1 = addURLParams(aUrl1, 'workFlowName', unitBMRModel.getProperty("WorkFlowName", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
            console.log("Request Url=" + aUrl1);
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
                        oResult.setText(myTxt);
                        refreshbmrTable();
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
        } else {
            oResult.setText("This unit in " + status + " status, So this action not allowed");
        }
    },
    scrapUnit: function() {
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var status = unitBMRModel.getProperty("Status", selectedRowIndex);
        if (status == "UNIT_STARTED") {
            var aUrl1 = "/" + schemaPackName + "/xsds/shopfloor/StandardActionsService.xsjs?";
            aUrl1 = addURLParams(aUrl1, 'cmd', 'scrapUnit');
            aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel.getProperty("UnitStatusKey", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'currentOperationName', SHOPFLOOR_OPERATION_NAME);
            aUrl1 = addURLParams(aUrl1, 'scrapReason', reasonCodeDropBox.getValue());
            aUrl1 = addURLParams(aUrl1, 'ESignature', eSignUserTF.getValue());
            aUrl1 = addURLParams(aUrl1, 'contextId', CONTEXT_OBJECT.ContextId);
            // Transaction related parameters
            aUrl1 = addURLParams(aUrl1, 'equipmentName', CONTEXT_OBJECT.EquipmentName);
            aUrl1 = addURLParams(aUrl1, 'operationName', CONTEXT_OBJECT.OperationName);
            aUrl1 = addURLParams(aUrl1, 'productionLine', CONTEXT_OBJECT.ProductionLineName);
            aUrl1 = addURLParams(aUrl1, 'workFlowName', unitBMRModel.getProperty("WorkFlowName", selectedRowIndex));
            aUrl1 = addURLParams(aUrl1, 'factoryId', CONTEXT_OBJECT.FactoryName);
            aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);
            aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
            aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
            console.log("Request Url=" + aUrl1);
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
                        oResult.setText(myTxt);
                        refreshbmrTable();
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
        } else {
            oResult.setText("This unit in " + status + " status, So this action not allowed");
        }
    },
});

function refreshbmrTable() {
    var bmrTable = sap.ui.getCore().byId("UnitDetailsBMR");
    var viewData = {};
    viewData.EntityName = "RuntimeUnitStatus";
    viewData.TimeZone = [{
        ColumnName: "PlannedCompletionDate"
    }, {
        ColumnName: "CreationTime"
    }];
    viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
    viewData.Condition = [{
        ColumnName: "Status",
        Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
        ConType: "or"
    }, {
        ColumnName: "SelfProcessingAllowed",
        Value: "TRUE",
        ConType: "and"
    }];
    viewData.Match = {
        CurrentOperationName: SHOPFLOOR_OPERATION_NAME
    };
    viewData.OrderBy = [{
        ColumnName: "CreationTime",
        Desc: false
    }];
    viewData.Projection = UNIT_STATUS_PROJECTION;
    viewData.schemaName = schemaPackName;
    viewData.cdsName = cdsName;
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",
        contentType: "application/json",
        data: JSON.stringify(viewData),
        dataType: "json",
        async: false,
        beforeSend: function(data) {
            sap.ui.core.BusyIndicator.show(0);
        },
        complete: function(data) {
            sap.ui.core.BusyIndicator.hide();
        },
        success: function(data) {
        	
        	var removeValFromIndex=[];
        	
        	for(var i=0; i<data.length;i++){
        		
        		var starts=data[i].UnitKey.OrderItemObj.OrderKey.OrderNumber;
        		if(starts.startsWith("WO")){
        			removeValFromIndex.push(i);
        		}
        		
        	}
        	

        	for (var i = removeValFromIndex.length -1; i >= 0; i--){
        		data.splice(removeValFromIndex[i],1);
        	}
        	  
        	
        	
        	
        	for(var i=0; i<data.length;i++){
        		
        		var date1=new Date(data[i].CreationTime);
            	var date2=new Date();
            	 // Convert both dates to milliseconds
            	  var date1_ms = date1.getTime();
            	  var date2_ms = date2.getTime();

            	  // Calculate the difference in milliseconds
            	  var difference_ms = date2_ms - date1_ms;
            	  //take out milliseconds
            	  difference_ms = difference_ms/1000;
            	  var seconds = Math.floor(difference_ms % 60);
            	  difference_ms = difference_ms/60; 
            	  var minutes = Math.floor(difference_ms % 60);
            	  difference_ms = difference_ms/60; 
            	  var hours = Math.floor(difference_ms % 24);  
            	  var days = Math.floor(difference_ms/24);
            	  var hr=hours.toString();
            	console.log(days + ' days, ' + hours + ' hours, ' + minutes + ' minutes, and ' + seconds + ' seconds');
            	if(hr.length==1){
            		hr='0'+hr;
            	}
            	var age=days.toString();
            	if(age.length<=1){
            		data[i].Age='0'+age+':'+hr;
            	}
            	else{
            		data[i].Age=age+':'+hr;
            	}
        	}
        	
        	
        	
        	
        
            unitBMRModel.setData({
                unitRows: data
            });
            bmrTable.setModel(unitBMRModel);
            bmrTable.bindRows("/unitRows");
            /*jQuery(function(){ 
		            // Attach Scroll Handler  
				    bmrTable._oVSb.attachScroll(function() {  
		            	ChangingColors(bmrTable);  
		            });  
		            ChangingColors(bmrTable); // Color Rows initially  
		        });*/
            //ChangingColors(bmrTable);
            console.log("Unit Table Refreshed");
            bmrTable.clearSelection();
        },
        error: function(response) {
            console.log("Request Failed==>", response);
        },
    });
}

function ChangingColors(bmrTable) {
    jQuery(function() {
        jQuery.each(bmrTable.getRows(), function(index, row) {
            var ctx = bmrTable.getContextByIndex(index);
            var unitNumber = ctx.getProperty("UnitKey/UnitNumber");
            if (unitNumber != null) {
                console.log(unitNumber.split("_").length);
                if (unitNumber.split("_").length > 1) {
                    row.$().css("background-color", "MistyRose");
                    //
                    //row.$().addClass('blue'); 
                } else {
                    row.$().css("background-color", "none");
                }
            }
        });
    });
}

function refreshbmrTableWithFilter(filterValue) {
    var oResult = sap.ui.getCore().byId("serverResponseTV");
    oResult.setText("");
    var bmrTable = sap.ui.getCore().byId("UnitDetailsBMR");
    var viewData = {};
    viewData.EntityName = "RuntimeUnitStatus";
    viewData.TimeZone = [{
        ColumnName: "PlannedCompletionDate"
    }, {
        ColumnName: "CreationTime"
    }];
    viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
    viewData.Condition = [{
        ColumnName: "Status",
        Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
        ConType: "or"
    }, {
        ColumnName: "SelfProcessingAllowed",
        Value: "TRUE",
        ConType: "and"
    }];
    viewData.Match = {
        CurrentOperationName: SHOPFLOOR_OPERATION_NAME,
        UnitKey: {
            UnitNumber: filterValue
        }
    };
    viewData.OrderBy = [{
        ColumnName: "CreationTime",
        Desc: false
    }];
    viewData.Projection = UNIT_STATUS_PROJECTION;
    viewData.schemaName = schemaPackName;
    viewData.cdsName = cdsName;
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",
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
                unitBMRModel.setData({
                    unitRows: data
                });
                bmrTable.setModel(unitBMRModel);
                bmrTable.bindRows("/unitRows");
                //ChangingColors(bmrTable);
            } else oResult.setText("Invalid Unit Number");
        },
    });
}

function addURLParams(url, paranName, paramValue) {
    url = url + paranName + '=' + paramValue + '&';
    return url;
}