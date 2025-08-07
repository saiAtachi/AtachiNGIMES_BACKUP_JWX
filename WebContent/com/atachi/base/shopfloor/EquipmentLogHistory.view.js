sap.ui.jsview("com.atachi.base.shopfloor.EquipmentLogHistory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.EquipmentLogHistory";
    },
    createContent: function(oController) {
        var checkTable1 = null;
        var table2 = null;
        var dcscolumn = {};
        var dcsAllObject = [];
        var checkListAllObject = [];
        var equipmentHistoryPrint = null;
        var dcsAllObject = [];
        var checkListAllObject = [];
       
        serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var layoutDCS = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
        });
        var layoutCheckList = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
        });
        var equipmentHistoryTable = new sap.ui.table.DataTable({
            width: '1050px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        //equipmentHistoryTable.removeStyleClass("sapUiTableAriaRowSel");
        var equipmentNameTF = new sap.ui.commons.TextField().bindProperty("value", "eDHRModel>/UnitNumber");;
        var equipmentNameTFLabel = new sap.ui.commons.Label({
            text: "Equipment Name :"
        });
        // this function is use to search unit history.
        var searchHistoryButton = new sap.ui.commons.Button({
            text: "Search EQPHistory",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                printButton.setEnabled(true);
                var equipmentHistoryCols = {
                    "cols": [{
                        "ColumnName": "EquipmentLogId",
                        "BindingAttribute": "EquipmentLogId"
                    }, {
                        "ColumnName": "EquipmentActivity",
                        "BindingAttribute": "EquipmentActivity"
                    }, {
                        "ColumnName": "Equipment Name",
                        "BindingAttribute": "EquipmentObj"
                    }, {
                        "ColumnName": "ReasonCode",
                        "BindingAttribute": "ReasonCodeObj"
                    }, {
                        "ColumnName": "Status",
                        "BindingAttribute": "Status"
                    }, {
                        "ColumnName": "Calibration",
                        "BindingAttribute": "Calibrated"
                    }, {
                        "ColumnName": "MaintenanceStartTime",
                        "BindingAttribute": "MaintenanceStartTimeUTC"
                    }, {
                        "ColumnName": "MaintenanceEndTime",
                        "BindingAttribute": "MaintenanceEndTimeUTC"
                    }, {
                        "ColumnName": "Duration",
                        "BindingAttribute": "Duration"
                    }, {
                        "ColumnName": "Comments",
                        "BindingAttribute": "Comments"
                    }, {
                        "ColumnName": "ApplicationUser",
                        "BindingAttribute": "ApplicationUserObj"
                    }, ]
                };
                layoutDCS.removeAllRows();
                layoutCheckList.removeAllRows();
                selectedEquipmentName = equipmentNameTF.getValue();
                var equipmentModel = new sap.ui.model.json.JSONModel();
                var viewData = {};
                viewData.EntityName = "EquipmentMaintenanceLogHistory";
                viewData.Condition = [{
                    ColumnName: "EquipmentObj",
                    Value: selectedEquipmentName
                }];
                viewData.TimeZone = [{
                    ColumnName: "MaintenanceEndTimeUTC"
                }, {
                    ColumnName: "MaintenanceStartTimeUTC"
                }];
                viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                viewData.Projection = {
                    EquipmentLogId: true,
                    EquipmentActivity: true,
                    EquipmentObj: true,
                    ReasonCodeObj: true,
                    Status: true,
                    MaintenanceStartTime: true,
                    MaintenanceEndTime: true,
                    Duration: true,
                    Calibrated: true,
                    Comments: true,
                    ApplicationUserObj: true,
                    MaintenanceStartTimeUTC: true,
                    MaintenanceEndTimeUTC: true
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
                        var result = data;
                        if (result != null && result != "") {
                            equipmentHistoryPrint = result;
                            serverResponse.setText("");
                            console.log("data==", data);
                            equipmentHistoryTable.setVisibleRowCount(data.length + 1);
                            var unitequipmentModel = new sap.ui.model.json.JSONModel();
                            unitequipmentModel.setData({
                                unitHistoryRows: data,
                                equipmentHistoryCols: equipmentHistoryCols
                            });
                            equipmentHistoryTable.setModel(unitequipmentModel);
                            equipmentHistoryTable.bindAggregation("columns", "/equipmentHistoryCols/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            equipmentHistoryTable.bindRows("/unitHistoryRows");
                            var viewData = {};
                            viewData.EntityName = "ConfigurationValues";
                            viewData.Condition = [{
                                ColumnName: "ConfigurationAttribute.AttributeName",
                                Value: "DataCollectionSet"
                            }, {
                                ColumnName: "ConfigurationAttribute.EntityType",
                                Value: "Equipment"
                            }];
                            viewData.Projection = {
                                AttributeValues: true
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
                                    console.log("Dcs Data", data);
                                    DataCollectionListArray = [];
                                    var results = data;
                                    console.log("results length", results.length);
                                    if (results != null && results.length > 0) {
                                        for (var index = 0; index < results.length; index++) {
                                            var configDCSString = results[index].AttributeValues;
                                            if (configDCSString != null && configDCSString != "") {
                                                var configDCSStringArray = configDCSString.split(";");
                                                for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
                                                    if (configDCSStringArray[indexDCS] != "" && DataCollectionListArray.indexOf(configDCSStringArray[indexDCS]) == -1) DataCollectionListArray[DataCollectionListArray.length] = configDCSStringArray[indexDCS];
                                                }
                                            }
                                        }
                                        for (var dcIndex = 0; dcIndex < DataCollectionListArray.length; dcIndex++) {
                                            loadDCSData(DataCollectionListArray[dcIndex]);
                                        }
                                    }
                                    var viewData = {};
                                    viewData.EntityName = "ConfigurationValues";
                                    viewData.Condition = [{
                                        ColumnName: "ConfigurationAttribute.AttributeName",
                                        Value: "CheckList"
                                    }];
                                    viewData.Projection = {
                                        AttributeValues: true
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
                                            console.log("CheckList Data", data);
                                            CheckListArray = [];
                                            var results = data;
                                            console.log("results length", results.length);
                                            if (results != null && results.length > 0) {
                                                for (var index = 0; index < results.length; index++) {
                                                    var configCheckListString = results[index].AttributeValues;
                                                    if (configCheckListString != null && configCheckListString != "") {
                                                        var configCheckListStringArray = configCheckListString.split(";");
                                                        for (var indexCheckList = 0; indexCheckList < (configCheckListStringArray.length - 1); indexCheckList++) {
                                                            if (configCheckListStringArray[indexCheckList] != "" && CheckListArray.indexOf(configCheckListStringArray[indexCheckList]) == -1) CheckListArray[CheckListArray.length] = configCheckListStringArray[indexCheckList];
                                                        }
                                                    }
                                                }
                                                for (var clIndex = 0; clIndex < CheckListArray.length; clIndex++) {
                                                    loadCheckListData(CheckListArray[clIndex]);
                                                }
                                            }
                                        },
                                        error: function(response) {
                                            console.log("Request Failed==>", response);
                                        },
                                    });
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                },
                            });
                        } else {
                            var viewData = {};
                            viewData.EntityName = "Equipment";
                            viewData.Condition = [{
                                ColumnName: "EquipmentName",
                                Value: selectedEquipmentName
                            }];
                            viewData.Projection = {
                                EquipmentName: true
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
                                    var checkEquipmentName = data;
                                    if (checkEquipmentName != null && checkEquipmentName != "") {
                                        serverResponse.setText("This Equipment History data not available !");
                                    } else {
                                        console.log("else part");
                                        serverResponse.setText(" Invalid Equipment Name.");
                                        printButton.setEnabled(false);
                                        equipmentHistoryTable.unbindRows();
                                    }
                                }
                            });
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                    },
                });
            }
        });
        // this function is use to load dcs data.
        function loadDCSData(dcsName) {
            console.log("check print dcs table ", dcsName);
            var viewData = {};
            viewData.EntityName = "DataCollectionSetAttribute";
            viewData.Condition = [{
                ColumnName: "DcsName",
                Value: dcsName
            }];
            viewData.Projection = {
                DcsName: true,
                AttributeName: true,
                AttributeType: true,
                Length: true,
                Precision: true,
                LowerLimit: true,
                UpperLimit: true,
                DefaultValue: true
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
                    dcsPrint = data;
                    dcscolumn = data;
                    console.log("DCS DATA-", dcscolumn);
                    console.log("DCSTABLE DATA-", data);
                    var dcsModel = new sap.ui.model.json.JSONModel();
                    var dcsCols = data;
                    if (data != null && data.length > 0) {
                        var firstColumn = [{
                                "AttributeName": "SerialNumber",
                                "ModifiedAttributeName": "SerialNumber"
                            }
                         
                        ];
                        for (var index = 0; dcsCols.length > index; index++) {
                            var currentRow = dcsCols[index];
                            console.log("chk----->", currentRow);
                            if (currentRow.AttributeName != null && currentRow.LowerLimit != null && currentRow.UpperLimit != null) {
                                dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + currentRow.LowerLimit + " - " + currentRow.UpperLimit + "," + "Def:" + currentRow.DefaultValue + "]";
                                firstColumn.push(dcsCols[index]);
                            } else if (currentRow.AttributeName != null) {
                                dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + "Def:" + currentRow.DefaultValue + "]";
                                firstColumn.push(dcsCols[index]);
                            }
                            if (currentRow.AttributeType != null && currentRow.AttributeType == "LocalDate") {
                                dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + "Def:" + currentRow.DefaultValue + "]";
                                firstColumn.push(dcsCols[index]);
                            }
                        }
                        var operationColumn = {
                            "AttributeName": "OperationName",
                            "ModifiedAttributeName": "OperationName"
                        };
                        firstColumn.push(operationColumn);
                        var equipmentColumn = {
                            "AttributeName": "EquipmentName",
                            "ModifiedAttributeName": "EquipmentName"
                        };
                        firstColumn.push(equipmentColumn);
                        var currentimeColumn = {
                            "AttributeName": "DataCollectedTime",
                            "ModifiedAttributeName": "DataCollectedTime"
                        };
                        firstColumn.push(currentimeColumn);
                        dcsCols = firstColumn;
                        console.log("dcsCols", dcsCols);
                        var viewData = {};
                        viewData.EntityName = dcsName;
                        viewData.Projection = {};
                        viewData.Cmd = "GETEQPHISTORY";
                        viewData.EquipmentName = equipmentNameTF.getValue();
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                                console.log("dcsVals" + JSON.stringify(data) + data.length);
                                if (data != null && data.length > 0) {
                                    var table = new sap.ui.table.DataTable({
                                        width: '1030px',
                                        selectionMode: sap.ui.table.SelectionMode.Single,
                                        editable: true,
                                    });
                                    layoutDCS.createRow(createPanelAndAddObject(dcsName, table));
                                    for (var i = 0; i < data.length; i++) {
                                        for (key in data[i]) {
                                            var textValue = data[i][key];
                                            if (typeof textValue !== "object" && typeof textValue === "string" && textValue.indexOf("/Date(") > -1) {
                                                var startIndex = textValue.indexOf("(");
                                                var endIndex = textValue.indexOf(")");
                                                var tempValue = textValue.substring(startIndex + 1, endIndex);
                                                var tempDate = new Date(parseInt(tempValue));
                                                data[i][key] = tempDate.toDateString();
                                            }
                                        }
                                    }
                                    dcsModel.setData({
                                        dcsCols: dcsCols,
                                        dcsRows: data
                                    });
                                    var printDcs = {};
                                    printDcs.Name = dcsName;
                                    printDcs.Column = dcsCols;
                                    printDcs.Rows = data;
                                    dcsAllObject[dcsAllObject.length] = printDcs;
                                    console.log("ALL DCS DATA--->", dcsAllObject);
                                    table.setModel(dcsModel);
                                    table.bindAggregation("columns", "/dcsCols", function(sId, oContext) {
                                        var textTF = new sap.ui.commons.TextField();
                                        textTF.setEditable(false);
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ModifiedAttributeName}",
                                            template: textTF.bindValue(oContext.getProperty("AttributeName")),
                                        });
                                    });
                                    table.setVisibleRowCount(data.length);
                                    table.bindRows("/dcsRows");
                                }
                            }
                        });
                    }
                }
            });
        }
        var checkListCols = {
            "cols": [{
                "ColumnName": "CheckList Item Name",
                "BindingAttribute": "CheckListItemName"
            }, {
                "ColumnName": "CheckList Status",
                "BindingAttribute": "CheckListItemValue"
            }]
        };
        // this function is use to load dcs data.
        function loadCheckListData(checkListName) {
            var viewData = {};
            viewData.EntityName = "EQPCheckListData";
            viewData.Condition = [{
                ColumnName: "EquipmentName",
                Value: equipmentNameTF.getValue()
            }, {
                ColumnName: "CheckListName",
                Value: checkListName
            }];
            viewData.Projection = {
                CheckListItemName: true,
                CheckListItemValue: true,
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
                    checklistPrint = data;
                    console.log("Check List Data-", data);
                    var checkListModel = new sap.ui.model.json.JSONModel();
                    if (data != null && data.length > 0) {
                        var checkListTable = new sap.ui.table.DataTable({
                            width: '1030px',
                            selectionMode: sap.ui.table.SelectionMode.Single,
                            editable: true,
                        });
                        layoutCheckList.createRow(createPanelAndAddObject(checkListName, checkListTable));
                        checkListModel.setData({
                            checkListRows: data,
                            checkListCols: checkListCols
                        });
                        var printchk = {};
                        printchk.Name = checkListName;
                        printchk.Rows = data;
                        checkListAllObject[checkListAllObject.length] = printchk;
                        checkListTable.setModel(checkListModel);
                        checkListTable.bindAggregation("columns", "/checkListCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        checkListTable.setVisibleRowCount(data.length + 1 + 1);
                        checkListTable.bindRows("/checkListRows");
                    }
                }
            });
        }
        var serverResponseTV = sap.ui.getCore().byId("UnitHistoryStatus");
        if (serverResponseTV === undefined) serverResponseTV = new sap.ui.commons.TextView("UnitHistoryStatus", {
            tooltip: "Results"
        });
        serverResponseTV.setText("");
        var printButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (equipmentNameTF.getValue() == '' || equipmentNameTF.getValue() == null || equipmentNameTF.getValue() == undefined) {
                    mbox("ERROR", "Equipment Name", "Please Enter The Equipment Name");
                    printButton.setEnabled(false);
                    return false;
                } else {
                    PrintRecords();
                    printButton.setEnabled(true);
                }
            }
        });

        function PrintRecords() {
            var equipmentData = null;
            var dcsData = null;
            var checklistPrint = null;
            equipmentData = equipmentHistoryPrint;
            dcsData = dcsPrint;
            checklistData = checklistPrint;
            var equipmentName = equipmentNameTF.getValue();
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;} @page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">EquipmentLog History Report</h2></center>');
            winprint.document.write("<table ><tr><td>Equipment Name       </td><td>:" + equipmentName + "</td></tr>");
            //Start  Equipment History Print  //
            var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>EquipmentLog History</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentLogId</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Activity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Reason Code</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Calibration</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>MaintenanceStartTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>MaintenanceEndTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Duration</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ApplicationUser</th>" + "</tr>";
            for (var windex = 0; windex < equipmentData.length; windex++) {
            	
                if (equipmentData[windex].ReasonCodeObj != null && equipmentData[windex].ReasonCodeObj != undefined) {
                    Reason = equipmentData[windex].ReasonCodeObj
                } else {
                    Reason = "";
                }
                if (equipmentData[windex].Status != null && equipmentData[windex].Status != undefined) {
                    StatusData = equipmentData[windex].Status
                } else {
                    StatusData = "";
                }
                if (equipmentData[windex].Calibrated != null && equipmentData[windex].Calibrated != undefined) {
                    CalibratedData = equipmentData[windex].Calibrated
                } else {
                    CalibratedData = "";
                }
                if (equipmentData[windex].MaintenanceStartTimeUTC != null && equipmentData[windex].MaintenanceStartTimeUTC != undefined) {
                    MaintenanceStartTime = equipmentData[windex].MaintenanceStartTimeUTC
                } else {
                    MaintenanceStartTime = "";
                }
                if (equipmentData[windex].MaintenanceEndTimeUTC != null && equipmentData[windex].MaintenanceEndTimeUTC != undefined) {
                    MaintenanceEndTime = equipmentData[windex].MaintenanceEndTimeUTC
                } else {
                    MaintenanceEndTime = "";
                }
                if (equipmentData[windex].Duration != null && equipmentData[windex].Duration != undefined) {
                    DurationTime = equipmentData[windex].Duration
                } else {
                    DurationTime = "";
                }
                if (equipmentData[windex].Comments != null && equipmentData[windex].Comments != undefined) {
                    CommentsData = equipmentData[windex].Comments
                } else {
                    CommentsData = "";
                }
                if (equipmentData[windex].ApplicationUserObj != null && equipmentData[windex].ApplicationUserObj != undefined) {
                    ApplicationUser = equipmentData[windex].ApplicationUserObj
                } else {
                    ApplicationUser = "";
                }
                if (equipmentData[windex].EquipmentLogId != null && equipmentData[windex].EquipmentLogId != undefined) {
                    Equipment_LogId = equipmentData[windex].EquipmentLogId
                } else {
                    Equipment_LogId = "";
                }
                if (equipmentData[windex].EquipmentActivity != null && equipmentData[windex].EquipmentActivity != undefined) {
                    Equipment_Activity = equipmentData[windex].EquipmentActivity
                } else {
                    Equipment_Activity = "";
                }
                if (equipmentData[windex].EquipmentObj != null && equipmentData[windex].EquipmentObj != undefined) {
                    Equipment_Obj = equipmentData[windex].EquipmentObj
                } else {
                    Equipment_Obj = "";
                }
                table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_LogId) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Activity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Obj) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Reason) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CalibratedData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (MaintenanceStartTime) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (MaintenanceEndTime) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DurationTime) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentsData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ApplicationUser) + '</td>' + '</tr>';
            }
            winprint.document.write('</table>');
            //Start Serialized DCS History Print  //
            var table2 = "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><h3>DataCollection</h3></tr>";
            for (var index = 0; index < dcsAllObject.length; index++) {
                var currentRow = dcsAllObject[index].Column;
                table2 += "<p>" + dcsAllObject[index].Name + "</p>";
                table2 += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>";
                for (i = 0; i < currentRow.length; i++) {
                    if (currentRow[i].ModifiedAttributeName != null && currentRow[i].ModifiedAttributeName != undefined) {
                        ModifiedAttribute_Name = currentRow[i].ModifiedAttributeName
                    } else {
                        ModifiedAttribute_Name = "-";
                    }
                    table2 += "<th style='border : 2px solid black;' width='8%'>" + ModifiedAttribute_Name + "</th>";
                }
                var row = dcsAllObject[index].Rows;
                table2 += "<tr>";
                for (i = 0; i < currentRow.length; i++) {
                    table2 += "<td ><table style='border : 1px solid black;' width='100%'><th>";
                    for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
                        if (row[checkIndex][currentRow[i].AttributeName] != null && row[checkIndex][currentRow[i].AttributeName] != undefined) {
                            Attribute_Name = row[checkIndex][currentRow[i].AttributeName]
                        } else {
                            Attribute_Name = "-";
                        }
                        table2 += "<tr ><td style='border : 1px solid black;' width='100%'>" + (Attribute_Name) + "</td></tr>";
                    }
                    table2 += "</th></table></td>";
                }
                table2 += "</tr>";
                table2 += "</tr>";
                table2 += "</table>";
            }
            winprint.document.write('</table>');
            //*********Start  CheckList Print**************//*  
            var table3 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>CheckList</h3></tr>";
            for (var clIndex = 0; clIndex < checkListAllObject.length; clIndex++) {
                var currentRow = checkListAllObject[clIndex].Rows;
                table3 += "<p>" + checkListAllObject[clIndex].Name + "</p>";
                table3 += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckList Item Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckList Status</th></tr>";
                for (var checkIndex = 0; checkIndex < currentRow.length; checkIndex++) {
                    table3 += "<tr td style='border : 2px solid black;'>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (currentRow[checkIndex].CheckListItemName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (currentRow[checkIndex].CheckListItemValue) + '</td>' + "</tr>";
                }
                table3 += "</table>";
            }
            winprint.document.write('</table>');
            winprint.document.write(table1 + table2 + table3);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }

        layout.createRow(equipmentNameTFLabel, equipmentNameTF, searchHistoryButton, printButton);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        var equipmentStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        equipmentStatusCellMLC.setColSpan(10);
        equipmentStatusCellMLC.addContent(createPanelAndAddObject("Equipment Log History", equipmentHistoryTable));
        layout.createRow(equipmentStatusCellMLC);
        var dcsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dcsCellMLC.setColSpan(10);
        dcsCellMLC.addContent(createPanelAndAddObject("Data Collection Set", layoutDCS));
        layout.createRow(dcsCellMLC);
        var checkListCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        checkListCellMLC.setColSpan(10);
        checkListCellMLC.addContent(createPanelAndAddObject("Check Lists", layoutCheckList));
        layout.createRow(checkListCellMLC);
        return layout;
    }
});

function createPanelAndAddObject(panelDesc, contentObj) {
    var panel = new sap.ui.commons.Panel();
    panel.setTitle(new sap.ui.core.Title({
        text: panelDesc
    }));
    panel.addStyleClass("SP_EDHR_equipmentHistoryTable");
    panel.removeAllContent();
    panel.addContent(contentObj);
    return panel;
}