sap.ui.jsview("com.atachi.base.shopfloor.BmrYcrSummary", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.BmrYcrSummary";
    },
    createContent: function(oController) {
        var pdsArrayObject = [];
        var printTempData = null;
        var printAllObjectData = null;
        layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            widths: ['120px', '160px', '160px', '180px', '120px', '180px', '120px']
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var ycrTimeLossTable = new sap.ui.table.DataTable({
            width: '4000px',
            visibleRowCount: 13
        });
        var batchNumberLabel = new sap.ui.commons.Label({
            text: "Batch Number:"
        });
        var batchNumberTF = new sap.ui.commons.TextField({
            tooltip: 'Change the Text',
            change: function() {
                ycrDropBox.setEnabled(false);
                shiftDropBox.setEnabled(false);
                startDateLabelText.setEnabled(false);
                endDateLabelText.setEnabled(false);
            }
        });
        var searchTimeLossHistoryButton = new sap.ui.commons.Button({
            text: "Search",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: getDataBySelection
        });
        // this variable is use to create label for YCR select
        // Shift.
        shiftLabel = new sap.ui.commons.Label({
            text: "Select Shift:",
            labelFor: "shiftDropbox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        shiftDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        shiftDropBox.setPlaceholder("Select Shift");
        var shiftTemplate = new sap.ui.core.ListItem({
            text: "{shiftNameList>ShiftName}"
        });
        orLabel = new sap.ui.commons.Label({
            text: "OR"
        });
        orLabelSearch = new sap.ui.commons.Label({
            text: "OR"
        });
        var data = {
            dataValue: new Date()
        };
        var dataend = {
            dataValue1: new Date()
        };
        startDateLabel = new sap.ui.commons.Label({
            text: "Start Date:",
            labelFor: "startDateDropBox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var retestDateValidation = new Date();
        retestDateValidation.setDate(retestDateValidation.getDate());
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        var oModelend = new sap.ui.model.json.JSONModel();
        oModelend.setData(dataend);
        sap.ui.getCore().setModel(oModelend);
        var StartDateValidation = new Date();
        StartDateValidation.setDate(StartDateValidation.getDate());
        startDateLabelText = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                        pattern: "yyyy-MM-dd"
                    },
                    {
                        maximum: StartDateValidation
                    }) 
            }
        }).setTooltip("Select Start Date");
        endDateLabel = new sap.ui.commons.Label({
            text: "End Date:",
            labelFor: "endDateLabelText"
        });
        endDateLabelText = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValue1",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                        pattern: "yyyy-MM-dd"
                    }, {
                        maximum: StartDateValidation
                    }
                )
            }
        }).setTooltip("Select End Date");
        //calling function 
        endDateLabelText.attachChange(function() {
            batchNumberTF.setEnabled(false);
            ycrDropBox.setEnabled(false);
            shiftDropBox.setEnabled(false);
        });

        function ycrDataByDateCall() {
            ServerResponse.setText("");
            var startDate = startDateLabelText.getValue() + ' ' + '00:00:00.000';
            var endDate = endDateLabelText.getValue() + ' ' + '23:59:59.997';
            console.log("startDate is", startDate);
            console.log("endDate is", endDate);
            pdsArrayObject = [];
            var timeLossCols = {
                "cols": [
                    {
                        "ColumnName": "Shift",
                        "BindingAttribute": "Shift"
                    }, {
                        "ColumnName": "Batch Number",
                        "BindingAttribute": "UnitNumber"
                    },
                    {
                        "ColumnName": "Product Name",
                        "BindingAttribute": "BomName"
                    }, {
                        "ColumnName": "ProcessStep",
                        "BindingAttribute": "ProcessStep"
                    }, {
                        "ColumnName": "Set Name",
                        "BindingAttribute": "SetName"
                    }, {
                        "ColumnName": "Ycr Name",
                        "BindingAttribute": "YcrName"
                    }, {
                        "ColumnName": "CreatedBy",
                        "BindingAttribute": "CreatedBy"
                    }, {
                        "ColumnName": "CheckedBy",
                        "BindingAttribute": "CheckedBy"
                    }, {
                        "ColumnName": "FinishTimeStamp",
                        "BindingAttribute": "FinishTimeStamp"
                    }, {
                        "ColumnName": "Start TimeStamp",
                        "BindingAttribute": "StartTimeStamp"
                    }, {
                        "ColumnName": "ObsoleteData",
                        "BindingAttribute": "ObsoleteData"
                    }, {
                        "ColumnName": "ObsoletedTimeStamp",
                        "BindingAttribute": "ObsoletedTimeStamp"
                    },
                ]
            };
            var viewData = {};
            viewData.EntityName = "YCRBMR";
            viewData.startDate = startDate;
            viewData.endDate = endDate;
            viewData.TimeZone = [{
                ColumnName: "CreatedTimeStamp"
            }, {
                ColumnName: "FinishTimeStamp"
            }, {
                ColumnName: "StartTimeStamp"
            }, {
                ColumnName: "ObsoletedTimeStamp"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByDateValuesBetween.xsjs",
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
                    console.log("TimeLoss data issssssss===>", data);
                    var dataStore = {};
                    for (var i = 0; i < data.length; i++) {
                        var pdsObject = {};
                        pdsObject.Id = data[i].PDSObjectID;
                        console.log("isss" + data[i].PDSObjectID);
                        pdsArrayObject.push(pdsObject);
                    }
                    console.log("pdsArrayObject", pdsArrayObject);
                    var commonObject = [];
                    var newObject = [];
                    var flag = true;
                    var rowData = [];
                    for (var index = 0; index < data.length; index++) {
                        commonObject = data[index];
                        ServerResponse.setText("");
                        var runtimeData = [];
                        var viewData = {};
                        viewData.EntityName = "YCRMapping";
                        viewData.Action = "getTimeLoss";
                        viewData.PDSObjectID = data[index].PDSObjectID;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
                            async: false,
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(childData) {
                                console.log("Child Object=", childData);
                                for (var k = 1; k < childData.length; k++) {
                                    commonObject[childData[k].Key] = childData[k].Value;
                                    console.log("Adding element in Child Object=", childData[k].Key, childData[k].Value);
                                    if (flag) {
                                        //alert("in If");
                                        var obj = {};
                                        obj.ColumnName = childData[k].Key.trim();
                                        obj.BindingAttribute = childData[k].Key.trim();
                                        timeLossCols.cols[timeLossCols.cols.length] = obj;
                                        console.log("timeloss cols isss", timeLossCols);
                                    }
                                }
                                newObject[newObject.length] = commonObject;
                                console.log("New Object=", commonObject);
                            }
                        });
                    }
                    var noDupeObj = {} //Create an associative array. It will not accept duplicate keys.
                    for (i = 0, n = timeLossCols.cols.length; i < n; i++) {
                        var item = timeLossCols.cols[i];
                        noDupeObj[item.ColumnName + "|" + item.BindingAttribute] = item;
                    }
                    var i = 0;
                    var nonDuplicatedArray = [];
                    for (var item in noDupeObj) {
                        nonDuplicatedArray[i++] = noDupeObj[item];
                    }
                    var timeLossCols1 = {
                        "cols": nonDuplicatedArray
                    };
                    console.log("newObject=", newObject, timeLossCols1);
                    var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
                    ycrTimeLossModel.setData("");
                    ycrTimeLossModel.setData({
                        timeLossRows: newObject,
                        timeLossCols1: timeLossCols1
                    });
                    ycrTimeLossTable.setModel(ycrTimeLossModel);
                    ycrTimeLossTable.bindAggregation("columns", "/timeLossCols1/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    ycrTimeLossTable.bindRows("/timeLossRows");
                }
            });
        }

        function loadShiftNames() {
            var shiftComboModel = new sap.ui.model.json.JSONModel();
            // this view is use to load the ReasonCode data.
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Shift";
            oAttributeMapData.Projection = {
                ShiftName: true,
                StartTime: true,
                EndTime: true
            };
            
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                    var obj = {};
                    obj.ShiftName = "Select";
                    data.splice(0, 0, obj);
                    shiftComboModel.setData({
                        shiftNameList: data
                    });
                    console.log('cols-', shiftComboModel.getJSON());
                    sap.ui.getCore().setModel(shiftComboModel, "shiftNameList");
                    shiftDropBox.addItem(new sap.ui.core.ListItem({
                        text: "NA"
                    }));
                    shiftDropBox.bindItems("shiftNameList>/shiftNameList", shiftTemplate);
                    console.log('values binded');
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this variable is use to create label for YCR select .
        ycrLabel = new sap.ui.commons.Label({
            text: "Select YCR:",
            labelFor: "ycrDropbox",
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        ycrDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8,
            change: function() {
                batchNumberTF.setEnabled(false);
                startDateLabelText.setEnabled(false);
                endDateLabelText.setEnabled(false);
            }
        });
        ycrDropBox.setPlaceholder("Select YCR");
        var ycrTemplate = new sap.ui.core.ListItem({
            text: "{ycrNameList>YcrName}"
        });

        function loadYcrNames() {
            var ycrComboModel = new sap.ui.model.json.JSONModel();
            // this view is use to load the ReasonCode data.
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "YCR";
            oAttributeMapData.Projection = {
                YcrName: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                    var obj = {};
                    obj.YcrName = "Select";
                    data.splice(0, 0, obj);
                    ycrComboModel.setData({
                        ycrNameList: data
                    });
                    console.log('cols-' + ycrComboModel.getJSON());
                    sap.ui.getCore().setModel(ycrComboModel, "ycrNameList");
                    ycrDropBox.removeAllItems();
                    ycrDropBox.addItem(new sap.ui.core.ListItem({
                        text: "NA"
                    }));
                    ycrDropBox.bindItems("ycrNameList>/ycrNameList", ycrTemplate);
                    console.log('values binded');
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        shiftDropBox.attachChange(function() {
            batchNumberTF.setEnabled(false);
            startDateLabelText.setEnabled(false);
            endDateLabelText.setEnabled(false);
        });
        function dataCallwithYCRNameAndShift() {
            ServerResponse.setText("");
            var unitNumber = batchNumberTF.getValue();
            pdsArrayObject = [];
            var timeLossCols = {
                "cols": [
                    {
                        "ColumnName": "Shift",
                        "BindingAttribute": "Shift"
                    }, {
                        "ColumnName": "Batch Number",
                        "BindingAttribute": "BatchNumber/UnitNumber"
                    },
                    {
                        "ColumnName": "Product Name",
                        "BindingAttribute": "BatchNumber/OrderItemObj/BomKey/BomName"
                    }, {
                        "ColumnName": "ProcessStep",
                        "BindingAttribute": "ProcessStep"
                    }, {
                        "ColumnName": "Set Name",
                        "BindingAttribute": "SetName"
                    }, {
                        "ColumnName": "Ycr Name",
                        "BindingAttribute": "YcrName"
                    }, {
                        "ColumnName": "CreatedBy",
                        "BindingAttribute": "CreatedBy"
                    }, {
                        "ColumnName": "CheckedBy",
                        "BindingAttribute": "CheckedBy"
                    }, {
                        "ColumnName": "FinishTimeStamp",
                        "BindingAttribute": "FinishTimeStamp"
                    }, {
                        "ColumnName": "Start TimeStamp",
                        "BindingAttribute": "StartTimeStamp"
                    }, {
                        "ColumnName": "ObsoleteData",
                        "BindingAttribute": "ObsoleteData"
                    }, {
                        "ColumnName": "ObsoletedTimeStamp",
                        "BindingAttribute": "ObsoletedTimeStamp"
                    },
                ]
            };
            var viewData = {};
            viewData.EntityName = "YCRBMR";
            viewData.Condition = [
                {
                    ColumnName: "YcrName",
                    Value: ycrDropBox.getValue(),
                    ConType: "and"
                }, {
                    ColumnName: "Shift",
                    Value: shiftDropBox.getValue()
                }
            ];
            viewData.TimeZone = [{
                ColumnName: "CreatedTimeStamp"
            }, {
                ColumnName: "FinishTimeStamp"
            }, {
                ColumnName: "StartTimeStamp"
            }, {
                ColumnName: "ObsoletedTimeStamp"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.Projection = {
                BatchNumber: {
                    UnitNumber: true,
                    OrderItemObj: {
                        BomKey: {
                            BomName: true
                        },
                        PartKey: {
                            PartDescription: true
                        }
                    }
                },
                ProcessStep: true,
                SetName: true,
                YcrName: true,
                CreatedBy: true,
                CreatedTimeStamp: true,
                CheckedBy: true,
                FinishTimeStamp: true,
                StartTimeStamp: true,
                ObsoleteData: true,
                ObsoletedTimeStamp: true,
                PDSObjectID: true,
                Shift: true
            };
            viewData.TimeZone = [{
                ColumnName: "CreatedTimeStamp"
            }, {
                ColumnName: "FinishTimeStamp"
            }, {
                ColumnName: "StartTimeStamp"
            }, {
                ColumnName: "ObsoletedTimeStamp"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.OrderBy = [{
                ColumnName: "StartTimeStamp",
                Desc: true
            }];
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
                    console.log("TimeLoss===>", data);
                    ServerResponse.setText("");
                    var pdsObject = {};
                    var dataStore = {};
                    for (var i = 0; i < data.length; i++) {
                        pdsObject.Id = data[i].PDSObjectID;
                    }
                    pdsArrayObject[pdsArrayObject.length] = pdsObject;
                    console.log("PdsObject", pdsArrayObject);
                    var commonObject = [];
                    var newObject = [];
                    var flag = true;
                    var rowData = [];
                    for (var index = 0; index < data.length; index++) {
                        commonObject = data[index];
                        var runtimeData = [];
                        var viewData = {};
                        viewData.EntityName = "YCRMapping";
                        viewData.Action = "getTimeLoss";
                        viewData.PDSObjectID = data[index].PDSObjectID;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
                            async: false,
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(childData) {
                                console.log("Child Object=", childData);
                                for (var k = 1; k < childData.length; k++) {
                                    commonObject[childData[k].Key] = childData[k].Value;
                                    console.log("Adding element in Child Object=", childData[k].Key, childData[k].Value);
                                    if (flag) {
                                        var obj = {};
                                        obj.ColumnName = childData[k].Key;
                                        obj.BindingAttribute = childData[k].Key;
                                        timeLossCols.cols[timeLossCols.cols.length] = obj;
                                    }
                                }
                                newObject[newObject.length] = commonObject;
                                console.log("New Object=", commonObject);
                            }
                        });
                    }
                    var noDupeObj = {} //Create an associative array. It will not accept duplicate keys.
                    for (i = 0, n = timeLossCols.cols.length; i < n; i++) {
                        var item = timeLossCols.cols[i];
                        noDupeObj[item.ColumnName + "|" + item.BindingAttribute] = item;
                    }
                    var i = 0;
                    var nonDuplicatedArray = [];
                    for (var item in noDupeObj) {
                        nonDuplicatedArray[i++] = noDupeObj[item];
                    }
                    var timeLossCols1 = {
                        "cols": nonDuplicatedArray
                    };
                    console.log("newObject=", newObject, timeLossCols1);
                    var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
                    ycrTimeLossModel.setData("");
                    ycrTimeLossModel.setData({
                        timeLossRows: newObject,
                        timeLossCols1: timeLossCols1
                    });
                    ycrTimeLossTable.setModel(ycrTimeLossModel);
                    ycrTimeLossTable.bindAggregation("columns", "/timeLossCols1/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    ycrTimeLossTable.bindRows("/timeLossRows");
                }
            });
        }

        function dataCallwithUnit() {
            ServerResponse.setText("");
            if (batchNumberTF.getValue() != "") {
                pdsArrayObject = [];
                var timeLossCols = {
                    "cols": [
                        {
                            "ColumnName": "Shift",
                            "BindingAttribute": "Shift"
                        }, {
                            "ColumnName": "Batch Number",
                            "BindingAttribute": "BatchNumber/UnitNumber"
                        },
                        {
                            "ColumnName": "Product Name",
                            "BindingAttribute": "BatchNumber/OrderItemObj/BomKey/BomName"
                        }, {
                            "ColumnName": "ProcessStep",
                            "BindingAttribute": "ProcessStep"
                        }, {
                            "ColumnName": "Set Name",
                            "BindingAttribute": "SetName"
                        }, {
                            "ColumnName": "Ycr Name",
                            "BindingAttribute": "YcrName"
                        }, {
                            "ColumnName": "CreatedBy",
                            "BindingAttribute": "CreatedBy"
                        }, {
                            "ColumnName": "CheckedBy",
                            "BindingAttribute": "CheckedBy"
                        }, {
                            "ColumnName": "FinishTimeStamp",
                            "BindingAttribute": "FinishTimeStamp"
                        }, {
                            "ColumnName": "Start TimeStamp",
                            "BindingAttribute": "StartTimeStamp"
                        }, {
                            "ColumnName": "ObsoleteData",
                            "BindingAttribute": "ObsoleteData"
                        }, {
                            "ColumnName": "ObsoletedTimeStamp",
                            "BindingAttribute": "ObsoletedTimeStamp"
                        }
                    ]
                };
                var viewData = {};
                viewData.EntityName = "YCRBMR";
                viewData.Condition = [
                    {
                        ColumnName: "UnitNumber",
                        Value: batchNumberTF.getValue()
                    }
                ];
                viewData.Projection = {
                    BatchNumber: {
                        UnitNumber: true,
                        OrderItemObj: {
                            BomKey: {
                                BomName: true
                            },
                            PartKey: {
                                PartDescription: true
                            }
                        }
                    },
                    ProcessStep: true,
                    SetName: true,
                    YcrName: true,
                    CreatedBy: true,
                    CreatedTimeStamp: true,
                    CheckedBy: true,
                    FinishTimeStamp: true,
                    StartTimeStamp: true,
                    ObsoleteData: true,
                    ObsoletedTimeStamp: true,
                    PDSObjectID: true,
                    Shift: true
                };
                viewData.TimeZone = [{
                    ColumnName: "CreatedTimeStamp"
                }, {
                    ColumnName: "FinishTimeStamp"
                }, {
                    ColumnName: "StartTimeStamp"
                }, {
                    ColumnName: "ObsoletedTimeStamp"
                }];
                viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                viewData.OrderBy = [{
                    ColumnName: "StartTimeStamp",
                    Desc: true
                }];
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
                        console.log("TimeLoss issssssssss===>", data);
                        if (data != null && data.length > 0) {
                            ServerResponse.setText("");
                            var pdsObject = {};
                            var dataStore = {};
                            for (var i = 0; i < data.length; i++) {
                                pdsObject.Id = data[i].PDSObjectID;
                            }
                            pdsArrayObject[pdsArrayObject.length] = pdsObject;
                            console.log("PdsObject", pdsArrayObject);
                            var commonObject = [];
                            var newObject = [];
                            var flag = true;
                            var rowData = [];
                            for (var index = 0; index < data.length; index++) {
                                commonObject = data[index];
                                var runtimeData = [];
                                var viewData = {};
                                viewData.EntityName = "YCRMapping";
                                viewData.Action = "getTimeLoss";
                                viewData.PDSObjectID = data[index].PDSObjectID;
                                viewData.schemaName = schemaPackName;
                                viewData.cdsName    = cdsName;
                                
                                $.ajax({
                                    type: "POST",
                                    url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
                                    async: false,
                                    contentType: "application/json",
                                    data: JSON.stringify(viewData),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(childData) {
                                        console.log("Child Object issssss=", childData);
                                        for (var k = 1; k < childData.length; k++) {
                                            commonObject[childData[k].Key] = childData[k].Value;
                                            console.log("Adding element in Child Object=", childData[k].Key, childData[k].Value);
                                            if (flag) {
                                                var obj = {};
                                                obj.ColumnName = childData[k].Key;
                                                obj.BindingAttribute = childData[k].Key;
                                                timeLossCols.cols[timeLossCols.cols.length] = obj;
                                            }
                                        }
                                        newObject[newObject.length] = commonObject;
                                        console.log("New Object=", commonObject);
                                    }
                                });
                            }
                            var noDupeObj = {} //Create an associative array. It will not accept duplicate keys.
                            for (i = 0, n = timeLossCols.cols.length; i < n; i++) {
                                var item = timeLossCols.cols[i];
                                noDupeObj[item.ColumnName + "|" + item.BindingAttribute] = item;
                            }
                            var i = 0;
                            var nonDuplicatedArray = [];
                            for (var item in noDupeObj) {
                                nonDuplicatedArray[i++] = noDupeObj[item];
                            }
                            var timeLossCols1 = {
                                "cols": nonDuplicatedArray
                            };
                            console.log("newObject=", newObject, timeLossCols1);
                            var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
                            ycrTimeLossModel.setData("");
                            ycrTimeLossModel.setData({
                                timeLossRows: newObject,
                                timeLossCols1: timeLossCols1
                            });
                            ycrTimeLossTable.setModel(ycrTimeLossModel);
                            ycrTimeLossTable.bindAggregation("columns", "/timeLossCols1/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            ycrTimeLossTable.bindRows("/timeLossRows");
                        } else {
                            ServerResponse.setText("Invalid Batch No.");
                            ycrTimeLossTable.bindRows("");
                        }
                    }
                });
            } else {
                ServerResponse.setText("Please Enter Batch No.");
            }
        }

        function refreshTimeLossTable() {
            pdsArrayObject = [];
            var timeLossCols = {
                "cols": [
                    {
                        "ColumnName": "Shift",
                        "BindingAttribute": "Shift"
                    }, {
                        "ColumnName": "Batch Number",
                        "BindingAttribute": "BatchNumber/UnitNumber"
                    },
                    {
                        "ColumnName": "Product Name",
                        "BindingAttribute": "BatchNumber/OrderItemObj/BomKey/BomName"
                    }, {
                        "ColumnName": "ProcessStep",
                        "BindingAttribute": "ProcessStep"
                    }, {
                        "ColumnName": "Set Name",
                        "BindingAttribute": "SetName"
                    }, {
                        "ColumnName": "Ycr Name",
                        "BindingAttribute": "YcrName"
                    }, {
                        "ColumnName": "CreatedBy",
                        "BindingAttribute": "CreatedBy"
                    }, {
                        "ColumnName": "CheckedBy",
                        "BindingAttribute": "CheckedBy"
                    }, {
                        "ColumnName": "FinishTimeStamp",
                        "BindingAttribute": "FinishTimeStamp"
                    }, {
                        "ColumnName": "Start TimeStamp",
                        "BindingAttribute": "StartTimeStamp"
                    }, {
                        "ColumnName": "ObsoleteData",
                        "BindingAttribute": "ObsoleteData"
                    }, {
                        "ColumnName": "ObsoletedTimeStamp",
                        "BindingAttribute": "ObsoletedTimeStamp"
                    },
                ]
            };
            var viewData = {};
            viewData.EntityName = "YCRBMR";
            viewData.Condition = [{
                ColumnName: "YcrName",
                Value: "Time Loss"
            }];
            viewData.Projection = {
                BatchNumber: {
                    UnitNumber: true,
                    OrderItemObj: {
                        BomKey: {
                            BomName: true
                        },
                        PartKey: {
                            PartDescription: true
                        }
                    }
                },
                ProcessStep: true,
                SetName: true,
                YcrName: true,
                CreatedBy: true,
                CreatedTimeStamp: true,
                CheckedBy: true,
                FinishTimeStamp: true,
                StartTimeStamp: true,
                ObsoleteData: true,
                ObsoletedTimeStamp: true,
                PDSObjectID: true,
                Shift: true
            };
            viewData.TimeZone = [{
                ColumnName: "CreatedTimeStamp"
            }, {
                ColumnName: "FinishTimeStamp"
            }, {
                ColumnName: "StartTimeStamp"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.OrderBy = [{
                ColumnName: "StartTimeStamp",
                Desc: true
            }];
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
                    console.log("TimeLoss===>", data);
                    ServerResponse.setText("");
                    var pdsObject = {};
                    var dataStore = {};
                    for (var i = 0; i < data.length; i++) {
                        pdsObject.Id = data[i].PDSObjectID;
                    }
                    pdsArrayObject[pdsArrayObject.length] = pdsObject;
                    console.log("PdsObject", pdsArrayObject);
                    var commonObject = [];
                    var newObject = [];
                    var flag = true;
                    var rowData = [];
                    for (var index = 0; index < data.length; index++) {
                        commonObject = data[index];
                        var runtimeData = [];
                        var viewData = {};
                        viewData.EntityName = "YCRMapping";
                        viewData.Action = "getTimeLoss";
                        viewData.PDSObjectID = data[index].PDSObjectID;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
                            async: false,
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(childData) {
                                console.log("Child Object=", childData);
                                for (var k = 1; k < childData.length; k++) {
                                    commonObject[childData[k].Key] = childData[k].Value;
                                    console.log("Adding element in Child Object=", childData[k].Key, childData[k].Value);
                                    if (flag) {
                                        var obj = {};
                                        obj.ColumnName = childData[k].Key;
                                        obj.BindingAttribute = childData[k].Key;
                                        timeLossCols.cols[timeLossCols.cols.length] = obj;
                                    }
                                }
                                flag = false;
                                newObject[newObject.length] = commonObject;
                                console.log("New Object=", commonObject);
                            }
                        });
                    }
                    console.log("newObject=", newObject, timeLossCols);
                    var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
                    ycrTimeLossModel.setData("");
                    ycrTimeLossModel.setData({
                        timeLossRows: newObject,
                        timeLossCols: timeLossCols
                    });
                    var printTimeLoss = {};
                    printAllObjectData = [];
                    printTimeLoss.Rows = newObject;
                    printTimeLoss.Column = timeLossCols;
                    printAllObjectData[printAllObjectData.length] = printTimeLoss;
                    ycrTimeLossTable.setModel(ycrTimeLossModel);
                    ycrTimeLossTable.bindAggregation("columns", "/timeLossCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    ycrTimeLossTable.bindRows("/timeLossRows");
                }
            });
        }
        function dataCallwithYCRName() {
            pdsArrayObject = [];
            var timeLossCols = {
                "cols": [
                    {
                        "ColumnName": "Shift",
                        "BindingAttribute": "Shift"
                    }, {
                        "ColumnName": "Batch Number",
                        "BindingAttribute": "BatchNumber/UnitNumber"
                    },
                    {
                        "ColumnName": "Product Name",
                        "BindingAttribute": "BatchNumber/OrderItemObj/BomKey/BomName"
                    }, {
                        "ColumnName": "ProcessStep",
                        "BindingAttribute": "ProcessStep"
                    }, {
                        "ColumnName": "Set Name",
                        "BindingAttribute": "SetName"
                    }, {
                        "ColumnName": "Ycr Name",
                        "BindingAttribute": "YcrName"
                    }, {
                        "ColumnName": "CreatedBy",
                        "BindingAttribute": "CreatedBy"
                    }, {
                        "ColumnName": "CheckedBy",
                        "BindingAttribute": "CheckedBy"
                    }, {
                        "ColumnName": "FinishTimeStamp",
                        "BindingAttribute": "FinishTimeStamp"
                    }, {
                        "ColumnName": "Start TimeStamp",
                        "BindingAttribute": "StartTimeStamp"
                    }, {
                        "ColumnName": "ObsoleteData",
                        "BindingAttribute": "ObsoleteData"
                    }, {
                        "ColumnName": "ObsoletedTimeStamp",
                        "BindingAttribute": "ObsoletedTimeStamp"
                    },
                ]
            };
            var viewData = {};
            viewData.EntityName = "YCRBMR";
            viewData.Condition = [{
                ColumnName: "YcrName",
                Value: ycrDropBox.getValue()
            }];
            viewData.Projection = {
                BatchNumber: {
                    UnitNumber: true,
                    OrderItemObj: {
                        BomKey: {
                            BomName: true
                        },
                        PartKey: {
                            PartDescription: true
                        }
                    }
                },
                ProcessStep: true,
                SetName: true,
                YcrName: true,
                CreatedBy: true,
                CreatedTimeStamp: true,
                CheckedBy: true,
                FinishTimeStamp: true,
                StartTimeStamp: true,
                ObsoleteData: true,
                ObsoletedTimeStamp: true,
                PDSObjectID: true,
                Shift: true
            };
            viewData.TimeZone = [{
                ColumnName: "CreatedTimeStamp"
            }, {
                ColumnName: "FinishTimeStamp"
            }, {
                ColumnName: "StartTimeStamp"
            }, {
                ColumnName: "ObsoletedTimeStamp"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.OrderBy = [{
                ColumnName: "StartTimeStamp",
                Desc: true
            }];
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
                    console.log("TimeLoss isssssssssss===>", data);
                    ServerResponse.setText("");
                    var pdsObject = {};
                    var dataStore = {};
                    for (var i = 0; i < data.length; i++) {
                        pdsObject.Id = data[i].PDSObjectID;
                    }
                    pdsArrayObject[pdsArrayObject.length] = pdsObject;
                    console.log("PdsObject issss", pdsArrayObject);
                    var commonObject = [];
                    var newObject = [];
                    var flag = true;
                    var rowData = [];
                    for (var index = 0; index < data.length; index++) {
                        commonObject = data[index];
                        var runtimeData = [];
                        var viewData = {};
                        viewData.EntityName = "YCRMapping";
                        viewData.Action = "getTimeLoss";
                        viewData.PDSObjectID = data[index].PDSObjectID;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRTimeLoss.xsjs",
                            async: false,
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(childData) {
                                console.log("Child Object=", childData);
                                for (var k = 1; k < childData.length; k++) {
                                    commonObject[childData[k].Key] = childData[k].Value;
                                    console.log("Adding element in Child Object=", childData[k].Key, childData[k].Value);
                                    if (flag) {
                                        var obj = {};
                                        obj.ColumnName = childData[k].Key;
                                        obj.BindingAttribute = childData[k].Key;
                                        timeLossCols.cols[timeLossCols.cols.length] = obj;
                                    }
                                }
                                newObject[newObject.length] = commonObject;
                                console.log("New Object=", commonObject);
                            }
                        });
                    }
                    var noDupeObj = {} //Create an associative array. It will not accept duplicate keys.
                    for (i = 0, n = timeLossCols.cols.length; i < n; i++) {
                        var item = timeLossCols.cols[i];
                        noDupeObj[item.ColumnName + "|" + item.BindingAttribute] = item;
                    }
                    var i = 0;
                    var nonDuplicatedArray = [];
                    for (var item in noDupeObj) {
                        nonDuplicatedArray[i++] = noDupeObj[item];
                    }
                    var timeLossCols1 = {
                        "cols": nonDuplicatedArray
                    };
                    console.log("newObject=", newObject, timeLossCols1);
                    var ycrTimeLossModel = new sap.ui.model.json.JSONModel();
                    ycrTimeLossModel.setData("");
                    ycrTimeLossModel.setData({
                        timeLossRows: newObject,
                        timeLossCols1: timeLossCols1
                    });
                    var printTimeLoss = {};
                    printAllObjectData = [];
                    printTimeLoss.Rows = newObject;
                    printTimeLoss.Column = timeLossCols;
                    printAllObjectData[printAllObjectData.length] = printTimeLoss;
                    ycrTimeLossTable.setModel(ycrTimeLossModel);
                    ycrTimeLossTable.bindAggregation("columns", "/timeLossCols1/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    ycrTimeLossTable.bindRows("/timeLossRows");
                }
            });
        }
        var refreshTimeLossHistoryButton = new sap.ui.commons.Button({
            text: "Refresh",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                batchNumberTF.setValue("");
                startDateLabelText.setValue("");
                endDateLabelText.setValue("");
                startDateLabelText.setEnabled(true);
                endDateLabelText.setEnabled(true);
                startDateLabelText.setValue("");
                endDateLabelText.setValue("");
                ycrDropBox.setEnabled(true);
                shiftDropBox.setEnabled(true);
                batchNumberTF.setEnabled(true);
                ycrDropBox.unbindItems();
                shiftDropBox.unbindItems();
                loadYcrNames();
                loadShiftNames();
                ycrTimeLossTable.unbindRows();
                ycrTimeLossTable.unbindColumns();
            }
        });
        function getDataBySelection() {
            if (batchNumberTF.getValue().trim() != "") {
                dataCallwithUnit();
            } else if (ycrDropBox.getValue() == "Select" && shiftDropBox.getValue() != "Select") {
                mbox("ERROR", "YCR", "Please Select YCR");
            } else if (ycrDropBox.getValue() != "Select" && shiftDropBox.getValue() != "Select") {
                dataCallwithYCRNameAndShift();
            } else if (ycrDropBox.getValue() != "Select") {
                dataCallwithYCRName();
            } else if (startDateLabelText.getValue() != "" && endDateLabelText.getValue() != "") {
                if ((new Date(endDateLabelText.getValue()).getTime() < (new Date(startDateLabelText.getValue()).getTime()))) {
                    mbox("ERROR", "Date", "Select Valid Date Format");
                } else {
                    ycrDataByDateCall();
                }
            } else {
                mbox("ERROR", "Enter Input", "Please Select Or Enter Your Input");
            }
        }
        layout.createRow(batchNumberLabel, batchNumberTF);
        layout.createRow('', orLabelSearch);
        layout.createRow(ycrLabel, ycrDropBox, shiftLabel, shiftDropBox);
        layout.createRow('', orLabel);
        layout.createRow(startDateLabel, startDateLabelText, endDateLabel, endDateLabelText);
        layout.createRow(searchTimeLossHistoryButton, refreshTimeLossHistoryButton);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(7);
        serverResponseMLC.addContent("");
        layout.createRow(serverResponseMLC);
        var panel = new sap.ui.commons.Panel();
        panel.setTitle(new sap.ui.core.Title({
            text: "YCR BMR"
        }));
        panel.removeAllContent();
        panel.addContent(new sap.ui.layout.HorizontalLayout({
            content: [ycrTimeLossTable]
        }));
        var ServerResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        ServerResponseMLC.setColSpan(4);
        ServerResponseMLC.addContent(ServerResponse);
        layout.createRow(ServerResponseMLC);
        var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(7);
        serverResponseDT.addContent(panel);
        layout.createRow(serverResponseDT);
        layout.createRow(serverResponseMLC);
        loadYcrNames();
        loadShiftNames();
        return layout;
    }
});