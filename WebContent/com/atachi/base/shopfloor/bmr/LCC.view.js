sap.ui.jsview("com.atachi.base.shopfloor.bmr.LCC", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.LCC";
    },
    createContent: function(oController) {
        var flag = true;
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1020px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '20px']
        });
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // creating DCS table.
        var lccDataTable = new sap.ui.table.DataTable({
            width: '1000px',
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var MapIdValue = null;
        var colsLCC1 = {
            "cols": [{
                "ColumnName": "Parameter",
                "BindingAttribute": "Parameter",
                "width": "200px"
            }, {
                "ColumnName": "Observations",
                "BindingAttribute": "Observations",
                "width": "100px"
            }, {
                "ColumnName": "Remarks",
                "BindingAttribute": "Remarks",
                "width": "100px"
            }, {
                "ColumnName": "EquipmentID",
                "BindingAttribute": "EquipmentID",
                "width": "100px"
            }, {
                "ColumnName": "Capacity",
                "BindingAttribute": "Capacity",
                "width": "100px"
            }, {
                "ColumnName": "Area",
                "BindingAttribute": "Area",
                "width": "100px"
            }]
        };
        var lccModel = new sap.ui.model.json.JSONModel();

        function refreshLCCData(response) {
            //lccDataTable.bindAggregation();
            lccModel.setData({
                lccRows: response,
                lccCols: colsLCC1
            });
            lccDataTable.setModel(lccModel);
            lccDataTable.bindAggregation("columns", "/lccCols/cols", function(sId, oContext) {
                var textTV = new sap.ui.commons.TextView();
                var bindString = oContext.getProperty("BindingAttribute");
                return new sap.ui.table.Column(sId, {
                    label: "{ColumnName}",
                    template: textTV.bindText(bindString),
                    sortProperty: bindString,
                    filterProperty: bindString,
                    width: oContext.getProperty("width")
                });
            });
            lccDataTable.bindRows("/lccRows");
        }
        // this view is use to Load Equipment combo if equipment is configured
        // in configuration.
        var viewData = {};
        viewData.Action = "get";
        viewData.BatchNumber = BMR_UNIT_NUMBER;
        viewData.LccName = LCCValue;
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateLCC.xsjs",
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
                refreshLCCData(data);
            }
        });
        // creating button for close dialog box.
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        // this function is to close event for dialog box.
        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        var dcsDialog = new sap.ui.commons.Dialog();
        dcsDialog.setKeepInWindow(true);
        dcsDialog.setTitle("Enter Line Clearence Check");
        dcsDialog.setWidth("500px");
        dcsDialog.setHeight("350px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        // dcsDialog.setAutoClose(false);
        dcsDialog.addButton(buttonClose);
        dcsDialog.setDefaultButton(buttonClose);
        // creating layout for DCS attribute.
        var lccDataResponse = new sap.ui.commons.TextView();
        var dcsItemLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '400px',
            columns: 2,
            widths: ['140px', '260px', ]
        });
        // dcsItemLayout.createRow(dcsMLC);
        dcsDialog.addContent(dcsItemLayout);
        var parameterLabel = new sap.ui.commons.Label({
            text: "Parameter"
        });
        var parameterTV = new sap.ui.commons.TextView({});
        var observationsLabel = new sap.ui.commons.Label({
            text: "Observations"
        });
        var observationsTF = new sap.ui.commons.TextField();
        var remarksLabel = new sap.ui.commons.Label({
            text: "Remarks"
        });
        var remarksTF = new sap.ui.commons.TextField();
        var capacityLabel = new sap.ui.commons.Label({
            text: "Capacity"
        });
        var capacityTF = new sap.ui.commons.TextField();
        var areaLabel = new sap.ui.commons.Label({
            text: "Area"
        });
        var areaTF = new sap.ui.commons.TextField();
        var equipmentIdLabel = new sap.ui.commons.Label({
            text: "Equipment ID"
        });
        var equipmentIdTF = new sap.ui.commons.TextField();
        dcsItemLayout.createRow(parameterLabel, parameterTV);
        dcsItemLayout.createRow(observationsLabel, observationsTF);
        dcsItemLayout.createRow(remarksLabel, remarksTF);
        dcsItemLayout.createRow(capacityLabel, capacityTF);
        dcsItemLayout.createRow(areaLabel, areaTF);
        dcsItemLayout.createRow(equipmentIdLabel, equipmentIdTF);
        // this button is use to add runtime DCS attribute value.
        var saveLCCButton = new sap.ui.commons.Button({
            text: "Save LCC",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var createJSONData = {};
                var data = {};
                createJSONData.BatchNumber = BMR_UNIT_NUMBER;
                data.Observations = observationsTF.getValue();
                data.Remarks = remarksTF.getValue();
                data.Capacity = capacityTF.getValue();
                data.Area = areaTF.getValue();
                data.LccName = LCCValue;
                data.OperationName = SHOPFLOOR_OPERATION_NAME;
                data.EquipmentID = equipmentIdTF.getValue();
                createJSONData.RequestData = data;
                createJSONData.KeyData = {
                    MapId: MapIdValue
                };
                // createJSONData.LCCData=LCC_DATA;
                createJSONData.Action = "ADD";
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateLCC.xsjs",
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
                        console.log("response", response);
                        refreshLCCData(response);
                        serverTV.setText("LCC Data Added Successfully for " + parameterTV.getText());
                        dcsDialog.close();
                    }
                });
                observationsTF.setValue("");
                remarksTF.setValue("");
                capacityTF.setValue("");
                areaTF.setValue("");
                equipmentIdTF.setValue("");
            }
        });
        var closeLCC = new sap.ui.commons.Button({
            text: "Close LCC",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: CloseDialog
        });
        // this function is to close event for dialog box.
        function CloseDialog(oControlEvent) {
            dcsDialog.close();
            //oControlEvent.getSource().getParent().close();
        }
        dcsItemLayout.createRow(lccDataResponse);
        dcsItemLayout.createRow(saveLCCButton, closeLCC);
        // this button is use to add runtime DCS attribute value.
        var addDCSButton = new sap.ui.commons.Button({
            text: "Add",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (parameterTV.getText() !== "") {
                    var parameter = parameterTV.getText();
                    var parameterHeader = selectLCCHeaderText(parameter)
                    if (parameterHeader == "False") {
                        dcsDialog.open();
                    } else {
                        serverTV.setText("selected LCC parameter is having header Text.");
                    }
                    //dcsDialog.open();
                } else {
                    serverTV.setText("Please select LCC parameter from below grid.");
                }
            }
        });

        function selectLCCHeaderText(parameter) {
            console.log("Inside");
            var HeadText;
            var HeadTextData = {};
            HeadTextData.EntityName = "LineClearanceCheckAttribute";
            HeadTextData.Condition = [{
                ColumnName: "AttributeName",
                Value: parameter
            }];
            HeadTextData.Projection = {
                IsHeaderText: true
            };
            HeadTextData.schemaName = schemaPackName;
            HeadTextData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(HeadTextData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    HeadText = data[0].IsHeaderText;
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return HeadText;
        }
        // this function is use to remove dcs attribute value.
        var removeDCSButton = new sap.ui.commons.Button({
            text: "Remove",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var createJSONData = {};
                var data = {};
                createJSONData.BatchNumber = BMR_UNIT_NUMBER;
                createJSONData.KeyData = {
                    MapId: MapIdValue
                };
                // createJSONData.LCCData=LCC_DATA;
                createJSONData.Action = "REMOVE";
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateLCC.xsjs",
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
                        refreshLCCData(response);
                        serverTV.setText("LCC Data Removed Successfully for " + parameterTV.getText());
                    }
                });
            }
        });
        lccDataTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            MapIdValue = lccModel.getProperty("MapId", selectedRowIndex);
            console.log('MapId value-' + MapIdValue);
            parameterTV.setText(lccModel.getProperty("Parameter", selectedRowIndex));
        });

        function startProcessData() {
            /*
             * if(LCC_DATA.length>0) {
             */
            var createJSONData = {};
            var data = {};
            data.BatchNumber = BMR_UNIT_NUMBER;
            data.LccName = LCCValue;
            data.ProcessStep = SHOPFLOOR_OPERATION_NAME;
            data.CreatedBy = sessionUserId;
            createJSONData.JSONEntityData = data;
            createJSONData.KeyData = {
                LccName: LCCValue,
                BatchNumber: BMR_UNIT_NUMBER,
                ProcessStep: SHOPFLOOR_OPERATION_NAME
            };
            // createJSONData.LCCData=LCC_DATA;
            createJSONData.Action = "Start";
            console.log('BMR_UNIT_NUMBER', BMR_UNIT_NUMBER);
            console.log('LCCValue', LCCValue);
            console.log('SHOPFLOOR_OPERATION_NAME', SHOPFLOOR_OPERATION_NAME);
            console.log('sessionUserId', sessionUserId);
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateLCC.xsjs",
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
                    refreshLCCData(response);
                    serverTV.setText("New LCC Data Generated.");
                }
            });
            /*
             * }else { serverTV.setText("There is no Line Clearence
             * Check parameters available"); }
             */
        }

        function checkProcessData(setNameValue) {
            setNameCommon = setNameValue;
            commonActionName = "CheckedBy"
            if (!rememberCheckBox.getChecked()) {
                eSignUserTF.setValue("");
                eSignPasswordTF.setValue("");
            }
            eSignResponseTV.setText("");
            eSigDialog.open();
        }

        function ESignProcessData(setNameValue) {
            setNameCommon = setNameValue;
            commonActionName = "CreatedBy"
            if (!rememberCheckBox.getChecked()) {
                eSignUserTF.setValue("");
                eSignPasswordTF.setValue("");
            }
            eSignResponseTV.setText("");
            eSigDialog.open();
        }
        var eSignResponseTV = new sap.ui.commons.TextView();
        var eSigDialog = new sap.ui.commons.Dialog();
        eSigDialog.setKeepInWindow(true);
        eSigDialog.setWidth("500px");
        eSigDialog.setHeight("200px");
        eSigDialog.addButton(buttonClose);

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        eSigDialog.setDefaultButton(buttonClose);
        var eSignUserLabel = new sap.ui.commons.Label({
            text: "User ID :",
            labelFor: "eSignUserTF"
        });
        var eSignUserTF = new sap.ui.commons.TextField();
        var eSignPasswordLabel = new sap.ui.commons.Label({
            text: "Password :",
            labelFor: "eSignPasswordTF"
        });
        var eSignPasswordTF = new sap.ui.commons.PasswordField({
            change: function() {
                eSignButton.focus();
            }
        });
        var eSignButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });
        // creating layout for dialog box.
        var rememberCheckBox = new sap.ui.commons.CheckBox({
            checked: false,
            text: "Remember Me"
        });
        // creating layout for dialog box.
        var eSigDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '470px',
            columns: 3,
            widths: ['150px', '160px', '160px']
        });
        eSigDialog.addContent(eSigDialogLayout);
        eSigDialogLayout.removeAllRows();
        eSignUserTF.setValue("");
        eSignPasswordTF.setValue("");
        eSignResponseTV.setText("");
        eSigDialog.setTitle("Electronic Signature Required");
        eSigDialog.setModal(true);
        eSigDialogLayout.createRow(eSignUserLabel, eSignUserTF);
        eSigDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
        eSigDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton, rememberCheckBox);
        var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
        eSigDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
        eSignButton.attachPress(function() {
            var eSignData = {};
            var userid = eSignUserTF.getValue(); //eSignUserTF.getValue();
            var password = eSignPasswordTF.getValue();
            if (userid == '') {
                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
            } else {
                if (password == '') {
                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                } else {
                    eSignData.UserId = userid;
                    eSignData.Password = password;
                    eSignData.ESign = true;
                    eSignData.schemaName = schemaPackName;
                    eSignData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(eSignData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            console.log("Esign Respose: ", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            serverTV.setText("");
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                console.log("Soming went wrong...Check with Administrator");
                            } else {
                                if (response === "loginSuccess") {
                                    eSignResponseTV.setText("Esign Respose1: " + response);
                                    var createJSONData = {};
                                    var data = {};
                                    /*if (commonActionName == "CheckedBy") {
                                    	data.CheckedBy = eSignData.UserId;
                                    	createJSONData.Action = commonActionName;
                                    } else {
                                    	data.CheckedBy = eSignData.UserId;
                                    	createJSONData.Action = commonActionName;
                                    }*/
                                    data.CheckedBy = eSignData.UserId;
                                    //console.log('eSignData.UserId>'+eSignData.UserId+'<data.CheckedBy>'+data.CheckedBy);
                                    createJSONData.Action = "CheckedBy";
                                    createJSONData.JSONEntityData = data;
                                    createJSONData.KeyData = {
                                        BatchNumber: BMR_UNIT_NUMBER,
                                        ProcessStep: SHOPFLOOR_OPERATION_NAME,
                                        LccName: LCCValue
                                    };
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateLCC.xsjs",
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
                                            console.log("Result==>", response);
                                            serverTV.setText(response);
                                        }
                                    });
                                    eSigDialog.close();
                                } else {
                                    eSignResponseTV.setText("Esign Respose: " + response);
                                }
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                        },
                    });
                }
            }
        });
        var completeLCCButton = new sap.ui.commons.Button({
            text: "Finish",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var createJSONData = {};
                createJSONData.KeyData = {
                    BatchNumber: BMR_UNIT_NUMBER,
                    ProcessStep: SHOPFLOOR_OPERATION_NAME,
                    LccName: LCCValue
                };
                // createJSONData.LCCData=LCC_DATA;
                console.log('-->>>>>' + LCCValue);
                createJSONData.Action = "FINISH";
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateLCC.xsjs",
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
                        alert('***' + response);
                        serverTV.setText(response);
                    },
                    error: function(response) {
                        alert('Error' + response);
                    }
                });
            }
        });
        var startLCCButton = new sap.ui.commons.Button({
            text: "Start",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                startProcessData();
            }
        });
        var eSignLCCButton = new sap.ui.commons.Button({
            text: "E Sign ",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                ESignProcessData();
            }
        });
        var checkLCCButton = new sap.ui.commons.Button({
            text: "Check ",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                checkProcessData();
            }
        });
        var serverTV = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var serverTVMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverTVMLC.setColSpan(7);
        serverTVMLC.addContent(serverTV);
        layout.createRow(startLCCButton, addDCSButton, removeDCSButton, completeLCCButton, eSignLCCButton, checkLCCButton);
        layout.createRow(serverTVMLC);
        var dataCollectionCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dataCollectionCellMLC.setColSpan(7);
        dataCollectionCellMLC.addContent(lccDataTable);
        layout.createRow(dataCollectionCellMLC);
        return layout;
    }
});