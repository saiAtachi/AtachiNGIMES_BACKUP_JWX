var reasonCodeDropBox = null;
var reasonCodeCompleteDB = null;
var defectCodeDropBox = null;
var eSignUserTF = null;
var BMR_UNIT_NUMBER = null;
var BMR_DCS_NAME1 = null;
var BMR_DCS_NAME2 = null;
var SHOPFLOOR_DCS_UNIT_KEY = null;
var PDS_PANEL_OBJ1 = null;
var PDS_PANEL_OBJ2 = null;
var DCS_PANEL_OBJ1 = null;
var DCS_PANEL_OBJ2 = null;
var CL_PENAL_OBJ1 = null;
var CL_PENAL_OBJ2 = null;
sap.ui.jsview("com.atachi.base.shopfloor.ProcessBMR1", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ProcessBMR1";
    },
    createContent: function(oController) {
        var bmrObject = null;
        try {
            console.log("screen is : ProcessBMR1.view ");
            var pdsViewMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            var pdsViewMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            var dcsViewMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            var dcsViewMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            var clViewMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            var clViewMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            sap.ui.core.BusyIndicator.show(0);
            var contextType = ["Please Select", "PRIOR-TO-START", "AFTER-START", "PRIOR-TO-PUT-ON-HOLD", "PRIOR-TO-RELEASE", "PRIOR-TO-SCRAP", "PRIOR-TO-MERGE", "PRIOR-TO-SPLIT", "RECORDING-LOSS", "RECORDING-LOSS"];
            var uploadErrorVar = null;
            var uploadedFile = '';
            var mandatoryFieldsVar = null;
            var workIntructions = null;
            // Written for upload file -- start
            var imagesUnit = null;
            var ReloadCount = 0;
            var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1070px',
                columns: 11,
                widths: ['100px', '160px', '90px', '90px', '90px', '90px', '90px', '90px', '90px', '90px', '90px'],
            });
            var workflow = "";
            var eSignStartFlag = false;
            var eSignScrapFlag = false;
            var eSignCompleteFlag = false;
            var eSignReleaseFlag = false;
            var eSignWorkflowFlag = false;
            var eSignHoldFlag = false;
            var eSignImagesFlag = false;
            var iDCSTab = new sap.ui.commons.Tab();
            var unitNameLabel = new sap.ui.commons.Label({
                text: "Unit Number:"
            });
            // this function is use to search unit.
            var oSearch = sap.ui.getCore().byId("unitNumberSF");
            if (oSearch === undefined) oSearch = new sap.ui.commons.SearchField("unitNumberSF", {
                enableListSuggest: false,
                enableClear: true,
                startSuggestion: 0,
            });
            var serverResponseTV = sap.ui.getCore().byId("serverResponseTV");
            if (serverResponseTV === undefined) serverResponseTV = new sap.ui.commons.TextView("serverResponseTV", {
                tooltip: "Results"
            });
            serverResponseTV.setText("");

            function closeDialog(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
            var eSignResponseTV = new sap.ui.commons.TextView();
            // creating dialog box for unit.
            var unitDialog = new sap.ui.commons.Dialog();
            unitDialog.setKeepInWindow(true);
            unitDialog.setWidth("500px");
            unitDialog.setHeight("300px");
            // unitDialog.setAutoClose(true);
            unitDialog.addButton(buttonClose);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });
            unitDialog.setDefaultButton(buttonClose);
            var eSignUserLabel = new sap.ui.commons.Label({
                text: "User ID :",
                labelFor: "eSignUserTF"
            });
            eSignUserTF = new sap.ui.commons.TextField();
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
            var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '490px',
                columns: 3,
                widths: ['150px', '160px', '180px']
            });
            unitDialog.addContent(unitDialogLayout);

            function addESignatureContents() {
                unitDialogLayout.removeAllRows();
                eSignUserTF.setValue("");
                eSignPasswordTF.setValue("");
                eSignResponseTV.setText("");
                unitDialog.setTitle("Electronic Signature Required");
                unitDialogLayout.createRow(eSignUserLabel, eSignUserTF);
                unitDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
                unitDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton);
                var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
                unitDialog.open();
            }
            // Create App User button
            var showWorkflow = new sap.ui.commons.Button({
                text: "Workflow",
                enabled: false,
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    initializeDialogBox1();
                }
            });
            // this function is use to initialize DialogBox.
            function initializeDialogBox1() {
                var editorDialog1 = new sap.ui.commons.Dialog();
                editorDialog1.setKeepInWindow(true);
                editorDialog1.setModal(false);
                editorDialog1.setResizable(true);
                editorDialog1.setTitle("Workflow [ " + workflow + " ]");
                editorDialog1.setWidth("98%");
                editorDialog1.setHeight("98%");
                editorDialog1.setAutoClose(false);
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog
                });
                editorDialog1.addButton(buttonClose);
                editorDialog1.setDefaultButton(buttonClose);
                editorDialog1.removeAllContent();
                var editorHTML1 = new sap.ui.core.HTML({
                    content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/jsPlumb/dom1.html?workflowName=' + workflow + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                });
                editorDialog1.addContent(editorHTML1);
                editorDialog1.open();
            }
            // Start unit functionality
            var startUnit = new sap.ui.commons.Button({
                text: "Start",
                style: sap.ui.commons.ButtonStyle.Accept,
                // press: oController.startUnit
                press: function() {
                    clearSelection();
                    eSignButton = null;
                    eSignButton = new sap.ui.commons.Button({
                        text: "Sign In",
                        style: sap.ui.commons.ButtonStyle.Accept
                    });
                    if (eSignStartFlag) {
                        addESignatureContents();
                        eSignButton.attachPress(function() {
                            var eSignData = {};
                            var userid = eSignUserTF.getValue();
                            var password = eSignPasswordTF.getValue();
                            if (userid == '') {
                                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                            } else {
                                if (password == '') {
                                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                } else {
                                    if (password == sessionPassword && userid == sessionUserId) {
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
                                                if (typeof response === "undefined") {
                                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                                    console.log("Soming went wrong...Check with Administrator");
                                                } else {
                                                    if (response === "loginSuccess") {
                                                        eSignResponseTV.setText("Esign Respose1: " + response);
                                                        oController.startUnit();
                                                        unitDialog.close();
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
                                    } else {
                                        eSignResponseTV.setText("Invalid User Id or Password.");
                                    }
                                }
                            }
                        });
                    } else {
                        oController.startUnit();
                    }
                }
            });
            var refreshButton = new sap.ui.commons.Button({
                text: "Refresh",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: refreshUnitTable
            });
            var reasonCodeLabel = new sap.ui.commons.Label({
                text: "Select Reason Code:",
                labelFor: "reasonCodeDropbox"
            });
            var defectCodeLabel = new sap.ui.commons.Label({
                text: "Select Defect Code:",
                labelFor: "defectCodeDropbox"
            });
            reasonCodeDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            reasonCodeCompleteDB = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            defectCodeDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            var reasonCodeTemplate = new sap.ui.core.ListItem({
                text: "{reasonCodeNameList>ReasonCodesName}"
            });
            var defectReasonCodeTemplate = new sap.ui.core.ListItem({
                text: "{defectReasonCodeNameList>ReasonCodesName}"
            });
            reasonCodeCompleteDB.attachChange(function() {
                console.log("Inside Attach change of reason code");
                unitDialogLayout.removeAllRows();
                defectCodeDropBox = new sap.ui.commons.DropdownBox({
                    maxPopupItems: 8
                });
                if (reasonCodeCompleteDB.getValue() == "FAIL") {
                    var reasonCodeData = {};
                    reasonCodeData.EntityName = "ReasonCodes";
                    reasonCodeData.Condition = [{
                        ColumnName: "Category",
                        Value: "DEFECT"
                    }, {
                        ColumnName: "Operations.OperationName",
                        Value: SHOPFLOOR_OPERATION_NAME
                    }];
                    reasonCodeData.OrderBy = [{
                        ColumnName: "ReasonCodesName",
                        Desc: false
                    }];
                    reasonCodeData.schemaName = schemaPackName;
                    reasonCodeData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(reasonCodeData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            var defectCodeDBModel = new sap.ui.model.json.JSONModel();
                            if (data != null && data.length > 0) {
                                defectCodeDBModel.setData({
                                    reasonCodeNameList: data
                                });
                                console.log('cols-' + defectCodeDBModel.getJSON());
                                sap.ui.getCore().setModel(defectCodeDBModel, "defectReasonCodeNameList");
                                defectCodeDropBox.bindItems("defectReasonCodeNameList>/reasonCodeNameList", defectReasonCodeTemplate);
                                console.log('values binded');
                            } else {
                                defectCodeDropBox.addItem(new sap.ui.core.ListItem({
                                    text: "NA"
                                }));
                            }
                            unitDialogLayout.createRow(reasonCodeLabel, reasonCodeCompleteDB);
                            unitDialogLayout.createRow(defectCodeLabel, defectCodeDropBox);
                            unitDialogLayout.createRow(saveCompleteReasonCodes);
                        }
                    });
                } else {
                    defectCodeDropBox.addItem(new sap.ui.core.ListItem({
                        text: "NA"
                    }));
                    unitDialogLayout.createRow(reasonCodeLabel, reasonCodeCompleteDB);
                    unitDialogLayout.createRow(saveCompleteReasonCodes);
                }
            });
            var saveHoldReasonCodes = new sap.ui.commons.Button({
                text: "Hold Unit",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    oController.holdUnit();
                    unitDialog.close();
                }
            });
            var saveScrapReasonCodes = new sap.ui.commons.Button({
                text: "Scrap Unit",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    oController.scrapUnit();
                    unitDialog.close();
                }
            });
            // this function is use to hold unit.
            var holdUnit = new sap.ui.commons.Button({
                text: "Hold",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    clearSelection();
                    eSignButton = null;
                    eSignButton = new sap.ui.commons.Button({
                        style: sap.ui.commons.ButtonStyle.Accept,
                        text: "Sign In"
                    });
                    if (eSignHoldFlag) {
                        addESignatureContents();
                        eSignButton.attachPress(function() {
                            var eSignData = {};
                            var userid = eSignUserTF.getValue();
                            var password = eSignPasswordTF.getValue();
                            if (userid == '') {
                                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                            } else {
                                if (password == '') {
                                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                } else {
                                    if (password == sessionPassword && userid == sessionUserId) {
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
                                                if (typeof response === "undefined") {
                                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                                    console.log("Soming went wrong...Check with Administrator");
                                                } else {
                                                    if (response === "loginSuccess") {
                                                        eSignResponseTV.setText("Esign Respose: " + response);
                                                        holdUnitAction();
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
                                    } else {
                                        eSignResponseTV.setText("Invalid User Id or Password.");
                                    }
                                }
                            }
                        });
                    } else {
                        unitDialog.setTitle("Reason Codes");
                        holdUnitAction();
                        unitDialog.open();
                    }
                }
            });
            // this function is use to hold unit action.
            function holdUnitAction() {
                var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                saveHoldReasonCodes.setEnabled(false);
                unitDialogLayout.removeAllRows();
                var reasonCodeData = {};
                reasonCodeData.EntityName = "ReasonCodes";
                reasonCodeData.Condition = [{
                    ColumnName: "Category",
                    Value: "HOLD"
                }, {
                    ColumnName: "Operations.OperationName",
                    Value: SHOPFLOOR_OPERATION_NAME
                }];
                reasonCodeData.OrderBy = [{
                    ColumnName: "ReasonCodesName",
                    Desc: false
                }];
                reasonCodeData.schemaName = schemaPackName;
                reasonCodeData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(reasonCodeData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != null && data.length > 0) {
                            reasonCodeComboModel.setData({
                                reasonCodeNameList: data
                            });
                            console.log('cols-' + reasonCodeComboModel.getJSON());
                            sap.ui.getCore().setModel(reasonCodeComboModel, "reasonCodeNameList");
                            reasonCodeDropBox.bindItems("reasonCodeNameList>/reasonCodeNameList", reasonCodeTemplate);
                            unitDialogLayout.removeAllRows();
                            unitDialogLayout.createRow(reasonCodeLabel, reasonCodeDropBox);
                            unitDialogLayout.createRow(saveHoldReasonCodes);
                            console.log('values binded');
                            unitDialog.setTitle("Reason Code Required");
                            saveHoldReasonCodes.setEnabled(true);
                        } else {
                            unitDialog.setTitle("Reason Code Required");
                            unitDialogLayout.createRow(eSignResponseTV);
                            eSignResponseTV.setText("HOLD Reason Codes not avaliable.");
                        }
                    }
                });
            }
            var saveCompleteReasonCodes = new sap.ui.commons.Button({
                text: "Complete Unit",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    oController.completeUnit();
                    unitDialog.close();
                }
            });
            // this function is use to complete unit.
            var completeUnit = new sap.ui.commons.Button({
                text: "Complete",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    clearSelection();
                    eSignButton = null;
                    eSignButton = new sap.ui.commons.Button({
                        style: sap.ui.commons.ButtonStyle.Accept,
                        text: "Sign In"
                    });
                    console.log("eSignCompleteFlag", eSignCompleteFlag);
                    if (eSignCompleteFlag) {
                        addESignatureContents();
                        eSignButton.attachPress(function() {
                            var eSignData = {};
                            var userid = eSignUserTF.getValue();
                            var password = eSignPasswordTF.getValue();
                            if (userid == '') {
                                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                            } else {
                                if (password == '') {
                                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                } else {
                                    if (password == sessionPassword && userid == sessionUserId) {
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
                                                if (typeof response === "undefined") {
                                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                                    console.log("Soming went wrong...Check with Administrator");
                                                } else {
                                                    if (response === "loginSuccess") {
                                                        eSignResponseTV.setText("Esign Respose: " + response);
                                                        completeUnitAction();
                                                        unitDialog.open();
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
                                    } else {
                                        eSignResponseTV.setText("Invalid User Id or Password.");
                                    }
                                }
                            }
                        });
                    } else {
                        unitDialog.setTitle("Reason Codes");
                        completeUnitAction();
                        unitDialog.open();
                    }
                }
            });
            // this function is use to complete unit.
            function completeUnitAction() {
                saveCompleteReasonCodes.setEnabled(false);
                reasonCodeCompleteDB.removeAllItems();
                var jsonCompletionReason = {};
                jsonCompletionReason.EntityName = "WorkflowStep";
                jsonCompletionReason.Condition = [{
                    ColumnName: "WorkflowNameParam.WorkflowName",
                    Value: WORKFLOW_NAME
                }, {
                    ColumnName: "SourceName",
                    Value: SHOPFLOOR_OPERATION_NAME
                }];
                jsonCompletionReason.Projection = {
                    RightMiddleReason: true,
                    TopCenterReason: true
                };
                console.log("jsonCompletionReason", jsonCompletionReason);
                var passFalg = false;
                jsonCompletionReason.schemaName = schemaPackName;
                jsonCompletionReason.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(jsonCompletionReason),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        console.log("Data", data.length);
                        if (data != null && data.length > 0) {
                            if (data[0].RightMiddleReason != null && data[0].RightMiddleReason != "") {
                                var targetReason1 = {};
                                targetReason1.EntityName = "WorkflowDetails";
                                targetReason1.Condition = [{
                                    ColumnName: "WorkflowName",
                                    Value: WORKFLOW_NAME
                                }, {
                                    ColumnName: "SourceConnectType",
                                    Value: "RightMiddle"
                                }, {
                                    ColumnName: "SourceOperationName",
                                    Value: SHOPFLOOR_OPERATION_NAME
                                }];
                                targetReason1.Projection = {
                                    TargetOperationName: true
                                };
                                targetReason1.schemaName = schemaPackName;
                                targetReason1.cdsName = cdsName;
                                $.ajax({
                                    type: "POST",
                                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(targetReason1),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(innerData) {
                                        if (innerData != null && innerData.length > 0 && innerData[0].TargetOperationName != null && innerData[0].TargetOperationName != "") {
                                            reasonCodeCompleteDB.addItem(new sap.ui.core.ListItem({
                                                text: data[0].RightMiddleReason
                                            }));
                                            console.log("Reason code1 added=" + data[0].RightMiddleReason);
                                            if (data[0].RightMiddleReason == "PASS") {
                                                passFalg = true;
                                            }
                                            unitDialog.setTitle("Reason Code Required");
                                            saveCompleteReasonCodes.setEnabled(true);
                                        }
                                    }
                                });
                            }
                            if (data[0].TopCenterReason != null && data[0].TopCenterReason != "") {
                                var targetReason2 = {};
                                targetReason2.EntityName = "WorkflowDetails";
                                targetReason2.Condition = [{
                                    ColumnName: "WorkflowName",
                                    Value: WORKFLOW_NAME
                                }, {
                                    ColumnName: "SourceConnectType",
                                    Value: "TopCenter"
                                }, {
                                    ColumnName: "SourceOperationName",
                                    Value: SHOPFLOOR_OPERATION_NAME
                                }];
                                targetReason2.Projection = {
                                    TargetOperationName: true
                                };
                                targetReason2.schemaName = schemaPackName;
                                targetReason2.cdsName = cdsName;
                                $.ajax({
                                    type: "POST",
                                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(targetReason2),
                                    dataType: "json",
                                    beforeSend: function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(innerData1) {
                                        if (innerData1 != null && innerData1.length > 0 && innerData1[0].TargetOperationName != null && innerData1[0].TargetOperationName != "") {
                                            reasonCodeCompleteDB.addItem(new sap.ui.core.ListItem({
                                                text: data[0].TopCenterReason
                                            }));
                                            console.log("Reason code2 added=" + data[0].TopCenterReason);
                                            if (passFalg) {
                                                reasonCodeCompleteDB.setValue("PASS");
                                            } else {
                                                reasonCodeCompleteDB.setValue(data[0].TopCenterReason);
                                                try {
                                                    reasonCodeCompleteDB.fireChange(data[0].TopCenterReason);
                                                } catch (exception) {
                                                    console.log("Ignore this Message=" + exception.message);
                                                }
                                            }
                                            saveCompleteReasonCodes.setEnabled(true);
                                        }
                                    },
                                });
                            }
                            unitDialogLayout.removeAllRows();
                            unitDialogLayout.createRow(reasonCodeLabel, reasonCodeCompleteDB);
                            unitDialogLayout.createRow(saveCompleteReasonCodes);
                        } else {
                            unitDialogLayout.createRow(eSignResponseTV);
                            eSignResponseTV.setText("Complete Reason Codes not avaliable.");
                        }
                    }
                });
            }
            // this function is use to scrap the units.
            var scrapUnit = new sap.ui.commons.Button({
                text: "Scrap",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    clearSelection();
                    if (eSignScrapFlag) {
                        eSignButton = null;
                        eSignButton = new sap.ui.commons.Button({
                            style: sap.ui.commons.ButtonStyle.Accept,
                            text: "Sign In"
                        });
                        addESignatureContents();
                        eSignButton.attachPress(function() {
                            var eSignData = {};
                            var userid = eSignUserTF.getValue();
                            var password = eSignPasswordTF.getValue();
                            if (userid == '') {
                                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                            } else {
                                if (password == '') {
                                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                } else {
                                    if (password == sessionPassword && userid == sessionUserId) {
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
                                                if (typeof response === "undefined") {
                                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                                    console.log("Soming went wrong...Check with Administrator");
                                                } else {
                                                    if (response === "loginSuccess") {
                                                        eSignResponseTV.setText("Esign Respose: " + response);
                                                        scapUnitAction();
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
                                    } else {
                                        eSignResponseTV.setText("Invalid User Id or Password.");
                                    }
                                }
                            }
                        });
                    } else {
                        unitDialog.setTitle("Reason Codes");
                        scapUnitAction();
                        unitDialog.open();
                    }
                }
            });
            // Written for upload file -- start
            var workInsList = null;
            var videoHtml = new sap.ui.core.HTML();
            // TODO
            function openWorkInstructions() {
                var workInsDialog = new sap.ui.commons.Dialog();
                workInsDialog.setKeepInWindow(true);
                workInsDialog.setWidth("1024px");
                workInsDialog.setHeight("500px");
                workInsDialog.setTitle("Work Instructions");
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    press: function(oControlEvent) {
                        oControlEvent.getSource().getParent().close();
                        videoHtml.destroy();
                    }
                });
                workInsDialog.addButton(buttonClose);
                workInsDialog.setDefaultButton(buttonClose);
                var workInsDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                    layoutFixed: true,
                    width: '950px',
                });
                workInsDialog.addContent(workInsDialogLayout);
                workInsDialogLayout.removeAllRows();
                for (var wiIndex = 0; wiIndex < workInsList.length; wiIndex++) {
                    setWorkInsData(workInsDialogLayout, wiIndex + 1, workInsList[wiIndex]);
                    if (wiIndex == workInsList.length - 1) workInsDialog.open();
                }
            }

            function setWorkInsData(workInsDialogLayout, wiIndex, workInsName) {
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "WorkInstruction";
                oAttributeMapData.Condition = [{
                    ColumnName: "WorkInstructionName",
                    Value: workInsName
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
                        if (data.length > 0) {
                            if (data[0].IsFreeText == "TRUE") {
                                var wiName = new sap.ui.commons.TextView({
                                    design: sap.ui.commons.TextViewDesign.H3,
                                    text: data[0].WorkInstructionName
                                });
                                var freeTextData = new sap.ui.commons.TextView({
                                    design: sap.ui.commons.TextViewDesign.H5,
                                    text: data[0].FreeTextArea
                                });
                                workInsDialogLayout.createRow(wiName);
                                workInsDialogLayout.createRow(freeTextData);
                            } else {
                                var wiName = new sap.ui.commons.TextView({
                                    design: sap.ui.commons.TextViewDesign.H3,
                                    text: data[0].WorkInstructionName
                                });
                                var fileName = new sap.ui.commons.TextView({
                                    design: sap.ui.commons.TextViewDesign.H5,
                                    text: "File Name: " + data[0].FileName
                                });
                                workInsDialogLayout.createRow(wiName);
                                workInsDialogLayout.createRow(fileName);
                                var type = data[0].FileType;
                                var fileService = "/" + schemaPackName + "/xsds/designer/DownloadFileService.xsjs?WorkInsName=" + workInsName + "&ReloadCount=" + (++ReloadCount);
                                if (type == 'image/jpeg' || type == 'image/png') {
                                    var oImg = new sap.ui.commons.Image({
                                        src: fileService,
                                        alt: workInsName + "_" + data[0].FileName,
                                        tooltip: 'Picture of Contact',
                                        height: '440px',
                                        width: '900px'
                                    });
                                    workInsDialogLayout.createRow(oImg);
                                    oImg.rerender();
                                } else if (type == "video/mp4") {
                                    videoHtml = new sap.ui.core.HTML();
                                    videoHtml.setContent('<video width="900px" height="440px" controls><source src="' + fileService + '" type="video/mp4"></video>');
                                    var html = new sap.ui.core.HTML();
                                    html.setContent('<a href="' + fileService + '" download="' + data[0].FileName + '">Download</a>');
                                    workInsDialogLayout.createRow(videoHtml);
                                } else if (type != null && type != "") {
                                    var html = new sap.ui.core.HTML();
                                    console.log("fileService" + fileService);
                                    html.setContent("<a href=" + fileService + " download='" + data[0].FileName + "'>Download Files</a>");
                                    workInsDialogLayout.createRow(html);
                                } else {
                                    var fileName = new sap.ui.commons.TextView({
                                        design: sap.ui.commons.TextViewDesign.H5,
                                        text: "File was not found,Please try to upload again."
                                    });
                                    workInsDialogLayout.createRow(fileName);
                                }
                            }
                        }
                    }
                });
            }
            workIntructions = new sap.ui.commons.Button({
                style: sap.ui.commons.ButtonStyle.Accept,
                text: "Work Instructions",
                press: openWorkInstructions
            });

            function fileDialog() {
                var unitStatusKey = unitBMRModel.getProperty("UnitStatusKey", selectedRowIndex);
                if (unitStatusKey != undefined && unitStatusKey != null) {
                    var importLayout = new sap.ui.commons.layout.MatrixLayout({
                        layoutFixed: true,
                        width: '800px',
                        columns: 2,
                        widths: ['100px', '700px']
                    });
                    var imgLayout = new sap.ui.commons.layout.MatrixLayout({
                        layoutFixed: true,
                        width: '790px',
                        columns: 2,
                        widths: ['100px', '680px']
                    });
                    var buttonClose1 = new sap.ui.commons.Button({
                        text: "Close",
                        style: sap.ui.commons.ButtonStyle.Accept,
                        press: function() {
                            importDialog.close();
                        }
                    });
                    var buttonSave = new sap.ui.commons.Button({
                        text: "Save",
                        style: sap.ui.commons.ButtonStyle.Accept,
                        press: function() {
                            var testurl = imageFileUploader.getValue();
                            if (validatingImgFields(testurl)) {
                                imageFileUploader.upload();
                            } else if (mandatoryFieldsVar == "contextTypeSelect") {
                                contextTypeSelect.setValueState(sap.ui.core.ValueState.Error);
                                sap.ui.commons.MessageBox.show("Please Select Any Context.", "ERROR", "Context");
                            } else if (mandatoryFieldsVar == "File upload") {
                                imageFileUploader.setValueState(sap.ui.core.ValueState.Error);
                                sap.ui.commons.MessageBox.show("Please Select The File To Upload.", "ERROR", "Upload File");
                            } else {
                                sap.ui.commons.MessageBox.show("Please Select The Correct File To Upload", "ERROR", "Wrong File Selected");
                            }
                        }
                    });
                    var uploadFileLabel = new sap.ui.commons.Label({
                        text: "Upload File : ",
                        required: true,
                        labelFor: "imageFileUploader"
                    });
                    var contextTypeLabel = new sap.ui.commons.Label({
                        text: "Context: ",
                        required: true,
                        labelFor: "contextTypeSelect"
                    });
                    var contextTypeSelect = new sap.ui.commons.DropdownBox();
                    contextTypeSelect.setTooltip("Select Column Edit Type");
                    for (var i = 0; i < contextType.length; i++) {
                        contextTypeSelect.addItem(new sap.ui.core.ListItem({
                            text: contextType[i]
                        }));
                    }
                    var comments = new sap.ui.commons.Label({
                        text: "Comments: ",
                        labelFor: "comments"
                    });
                    var cmtTextImage = new sap.ui.commons.TextArea({
                        tooltip: 'Comments Area',
                        width: '350px'
                    });
                    var oImg = null;
                    var importDialog = new sap.ui.commons.Dialog({
                        modal: true
                    });
                    importDialog.setKeepInWindow(true);
                    importDialog.setTitle("Unit Status Images");
                    importDialog.setWidth("830px");
                    importDialog.setHeight("600px");
                    importDialog.setAutoClose(false);
                    var imageResponse = new sap.ui.commons.TextView();
                    var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
                    var fileService = "/" + schemaPackName + "/xsds/shopfloor/DownloadFileService.xsjs?UnitStatusKey=" + unitStatusKey + "&ReloadCount=" + (++ReloadCount);
                    oImg = new sap.ui.commons.Image({
                        src: fileService,
                        alt: "Image not Available",
                        height: '350px',
                        width: '790px'
                    });
                    var imageFileUploader = new sap.ui.commons.FileUploader({
                        maximumFileSize: 300,
                        mimeType: "image",
                        fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,bmp",
                        uploadOnChange: false,
                        multiple: true,
                        uploadUrl: "/" + schemaPackName + "/xsds/shopfloor/UnitImageUploadService.xsjs",
                        parameters: [new sap.ui.unified.FileUploaderParameter({
                            name: "UnitStatusKey",
                            value: unitStatusKey
                        })],
                        change: function(oEvent) {
                            uploadErrorVar = null;
                            mandatoryFieldsVar = null;
                            var tempfileName = imageFileUploader.getValue();
                            if (tempfileName != null && tempfileName != '') {
                                imageFileUploader.setValueState(sap.ui.core.ValueState.Success);
                            }
                            imageFileUploader.removeParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Comments",
                            }))
                            var val = cmtTextImage.getValue();
                            imageFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Comments",
                                value: val
                            }));
                            imageFileUploader.removeParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Context",
                            }))
                            var val = contextTypeSelect.getValue();
                            imageFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Context",
                                value: val
                            }));
                        },
                        fileSizeExceed: function(oEvent) {
                            var sName = oEvent.getParameter("fileName");
                            var fSize = oEvent.getParameter("fileSize");
                            var fLimit = imageFileUploader.getMaximumFileSize();
                            uploadErrorVar = "File size exceeded";
                            sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
                        },
                        typeMissmatch: function(oEvent) {
                            var sName = oEvent.getParameter("fileName");
                            var sType = oEvent.getParameter("fileType");
                            var sMimeType = imageFileUploader.getMimeType();
                            if (!sMimeType) {
                                sMimeType = imageFileUploader.getFileType();
                            }
                            uploadErrorVar = "Wrong File type";
                            sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
                        },
                    });
                    importLayout.removeAllRows();
                    importDialog.setDefaultButton(buttonClose1);
                    imageCell.removeAllContent();
                    importDialog.removeAllContent();
                    importLayout.createRow(uploadFileLabel, imageFileUploader);
                    if (contextTypeSelect.getValue() != null && contextTypeSelect.getValue() != '' && contextTypeSelect.getValue() != '') {
                        contextTypeSelect.setValueState(sap.ui.core.ValueState.Success);
                    }
                    console.log("before contextTypeSelect " + contextTypeSelect.getValue());
                    importLayout.createRow(contextTypeLabel, contextTypeSelect);
                    importLayout.createRow(comments, cmtTextImage);
                    var resCell = new sap.ui.commons.layout.MatrixLayoutCell();
                    resCell.setColSpan(2);
                    resCell.addContent(imageResponse);
                    importLayout.createRow(resCell);
                    importLayout.createRow(buttonSave, buttonClose1);
                    imageCell.setColSpan(2);
                    imageCell.addContent(oImg);
                    imgLayout.createRow(imageCell);
                    var imageLayCell = new sap.ui.commons.layout.MatrixLayoutCell();
                    imageLayCell.removeAllContent();
                    imageLayCell.setColSpan(2);
                    imageLayCell.addContent(imgLayout);
                    importLayout.createRow(imageLayCell);
                    importDialog.addContent(importLayout);
                    refreshImageData(unitStatusKey);
                    importDialog.open();
                    contextTypeSelect.attachChange(function() {
                        {
                            imageFileUploader.removeParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Context",
                            }))
                            var val = contextTypeSelect.getValue();
                            imageFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Context",
                                value: val
                            }));
                            contextTypeSelect.setValueState(sap.ui.core.ValueState.Success);
                        }
                    });
                    cmtTextImage.attachChange(function() {
                        {
                            imageFileUploader.removeParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Comments",
                            }))
                            var val = cmtTextImage.getValue();
                            console.log("cmtTextImage In attach on change: " + val);
                            imageFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "Comments",
                                value: val
                            }));
                        }
                    });
                    imageFileUploader.attachUploadComplete(function(oEvent) {
                        var sResponse = oEvent.getParameter("response");
                        console.log("Response=", sResponse);
                        imageResponse.setText(sResponse);
                        var fileService = "/" + schemaPackName + "/xsds/shopfloor/DownloadFileService.xsjs?UnitStatusKey=" + unitStatusKey + "&ReloadCount=" + (++ReloadCount);
                        var oImg = new sap.ui.commons.Image({
                            src: fileService,
                            alt: "Image not Available",
                            height: '350px',
                            width: '790px'
                        });
                        imageCell.removeAllContent();
                        imageCell.addContent(oImg);
                    });
                } else {
                    sap.ui.commons.MessageBox.show("Please Select Unit Status Record", "WARNING", "Unit Status Record Not Selected");
                }
            }
            imagesUnit = new sap.ui.commons.Button({
                style: sap.ui.commons.ButtonStyle.Accept,
                text: "Images",
                press: fileDialog
            });
            // this function is use to refresh WorkInstruction.
            function refreshImageData(unitStatusKey) {
                var viewData = {};
                viewData.EntityName = "UnitImages";
                viewData.Projection = {
                    Context: true,
                    Comments: true
                };
                viewData.Condition = [{
                    ColumnName: "UnitStatusKey",
                    Value: unitStatusKey
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                            cmtTextImage.setValue(data[0].Comments);
                            contextTypeSelect.setValue(data[0].Context)
                        }
                    }
                });
            }

            function closeDialog1(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
            // Written for upload file -- end
            var saveReleaseReasonCodes = new sap.ui.commons.Button({
                text: "Release Unit",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    oController.releaseUnit();
                    unitDialog.close();
                }
            });
            // this function is use to release the units.
            var releaseUnit = new sap.ui.commons.Button({
                text: "Release",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    clearSelection();
                    if (eSignReleaseFlag) {
                        eSignButton = null;
                        eSignButton = new sap.ui.commons.Button({
                            style: sap.ui.commons.ButtonStyle.Accept,
                            text: "Sign In"
                        });
                        addESignatureContents();
                        eSignButton.attachPress(function() {
                            var eSignData = {};
                            var userid = eSignUserTF.getValue();
                            var password = eSignPasswordTF.getValue();
                            if (userid == '') {
                                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                            } else {
                                if (password == '') {
                                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                } else {
                                    if (password == sessionPassword && userid == sessionUserId) {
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
                                                if (typeof response === "undefined") {
                                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                                    console.log("Soming went wrong...Check with Administrator");
                                                } else {
                                                    if (response === "loginSuccess") {
                                                        eSignResponseTV.setText("Esign Respose: " + response);
                                                        releaseUnitAction();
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
                                    } else {
                                        eSignResponseTV.setText("Invalid User Id or Password.");
                                    }
                                }
                            }
                        });
                    } else {
                        unitDialog.setTitle("Reason Codes");
                        releaseUnitAction();
                        unitDialog.open();
                    }
                }
            });

            function releaseUnitAction() {
                var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                saveReleaseReasonCodes.setEnabled(false);
                unitDialogLayout.removeAllRows();
                var reasonCodeData = {};
                reasonCodeData.EntityName = "ReasonCodes";
                reasonCodeData.Condition = [{
                    ColumnName: "Category",
                    Value: "RELEASE"
                }, {
                    ColumnName: "Operations.OperationName",
                    Value: SHOPFLOOR_OPERATION_NAME
                }];
                reasonCodeData.OrderBy = [{
                    ColumnName: "ReasonCodesName",
                    Desc: false
                }];
                reasonCodeData.schemaName = schemaPackName;
                reasonCodeData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(reasonCodeData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != null && data.length > 0) {
                            reasonCodeComboModel.setData({
                                reasonCodeNameList: data
                            });
                            console.log('cols-' + reasonCodeComboModel.getJSON());
                            sap.ui.getCore().setModel(reasonCodeComboModel, "reasonCodeNameList");
                            reasonCodeDropBox.bindItems("reasonCodeNameList>/reasonCodeNameList", reasonCodeTemplate);
                            unitDialogLayout.createRow(reasonCodeLabel, reasonCodeDropBox);
                            unitDialogLayout.createRow(saveReleaseReasonCodes);
                            console.log('values binded');
                            saveReleaseReasonCodes.setEnabled(true);
                        } else {
                            unitDialogLayout.createRow(eSignResponseTV);
                            eSignResponseTV.setText("Release Reason Codes not avaliable.");
                        }
                    }
                });
            }

            function scapUnitAction() {
                var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                saveScrapReasonCodes.setEnabled(false);
                unitDialogLayout.removeAllRows();
                var reasonCodeData = {};
                reasonCodeData.EntityName = "ReasonCodes";
                reasonCodeData.Condition = [{
                    ColumnName: "Category",
                    Value: "SCRAP"
                }, {
                    ColumnName: "Operations.OperationName",
                    Value: SHOPFLOOR_OPERATION_NAME
                }];
                reasonCodeData.OrderBy = [{
                    ColumnName: "ReasonCodesName",
                    Desc: false
                }];
                reasonCodeData.schemaName = schemaPackName;
                reasonCodeData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(reasonCodeData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != null && data.length > 0) {
                            reasonCodeComboModel.setData({
                                reasonCodeNameList: data
                            });
                            console.log('cols-' + reasonCodeComboModel.getJSON());
                            sap.ui.getCore().setModel(reasonCodeComboModel, "reasonCodeNameList");
                            reasonCodeDropBox.bindItems("reasonCodeNameList>/reasonCodeNameList", reasonCodeTemplate);
                            unitDialogLayout.createRow(reasonCodeLabel, reasonCodeDropBox);
                            unitDialogLayout.createRow(saveScrapReasonCodes);
                            unitDialogLayout.createRow(saveScrapReasonCodes);
                            console.log('values binded');
                            unitDialog.setTitle("Reason Code Required");
                            saveScrapReasonCodes.setEnabled(true);
                        } else {
                            unitDialogLayout.createRow(eSignResponseTV);
                            eSignResponseTV.setText("Scrap Reason Codes not avaliable.");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                    },
                });
            }
            var unitCompletionDialog = new sap.ui.commons.Dialog({
                modal: true
            });
            unitCompletionDialog.setKeepInWindow(true);
            unitCompletionDialog.setWidth("500px");
            unitCompletionDialog.setHeight("300px");
            unitCompletionDialog.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });
            unitCompletionDialog.setDefaultButton(buttonClose);
            var unitCompletionDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '490px',
                columns: 3,
                widths: ['150px', '160px', '180px']
            });
            unitCompletionDialog.addContent(unitCompletionDialogLayout);
            var cmtText = new sap.ui.commons.TextArea({
                tooltip: 'Comments Area',
                width: '450px'
            });
            cmtText.setPlaceholder("Enter Comments for Images");
            var cmtValueText = new sap.ui.commons.TextArea({
                tooltip: 'Overall Comments',
                width: '450px',
                height: '150px'
            });
            var saveCmt = new sap.ui.commons.Button({
                text: "Save Comments",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    if (cmtText.getValue().trim() != null && cmtText.getValue().trim() != "") unitComments();
                    else commentResponse.setText("Please Enter Comments");
                }
            });
            var cancelCmt = new sap.ui.commons.Button({
                text: "Cancel Comments",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    cmtText.setValue("");
                    commentResponse.setText("");
                    // unitCompletionDialog.close();
                }
            });
            var commentResponse = new sap.ui.commons.TextView({
                tooltip: "Results"
            });
            var commentUnit = new sap.ui.commons.Button({
                text: "Comments",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    unitCompletionDialogLayout.removeAllRows();
                    unitCompletionDialog.setTitle("Enter Your Comments");
                    var addCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                    unitCompletionDialogLayout.createRow(addCell.addContent(cmtValueText));
                    unitCompletionDialogLayout.createRow(addCell.addContent(cmtText));
                    unitCompletionDialogLayout.createRow(addCell.addContent(saveCmt));
                    unitCompletionDialogLayout.createRow(addCell.addContent(cancelCmt));
                    unitCompletionDialogLayout.createRow(addCell.addContent(commentResponse));
                    cmtValueText.setValue("");
                    commentResponse.setText("");
                    unitCompletionDialog.open();
                    getComments();
                }
            });

            function unitComments() {
                var unitNumber = null;
                var data = unitDataTable.getModel();
                var index = unitDataTable.getContextByIndex(unitDataTable.getSelectedIndex());
                unitNumber = data.getProperty("UnitKey/UnitNumber", index);
                console.log("unitNumber", unitNumber);
                if (unitNumber != null && unitNumber != "") {
                    var newcommentssave = cmtText.getValue().trim();
                    var contextId = CONTEXT_OBJECT.ContextId;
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
                            console.log("results", runtimeUnit);
                            var commentsData = {};
                            var createJSONData = {};
                            commentsData.UnitKey = runtimeUnit[0].UnitKey.UnitKey;
                            commentsData.Comment = newcommentssave;
                            commentsData.ContextObj = contextId;
                            commentsData.ContextSpecific = "true";
                            commentsData.CollectedAt = "StandardTransactions"; /* unitNumberTF.getValue(); */
                            createJSONData.JSONEntityData = commentsData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/CreateComments.xsjs",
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
                                    var append = sessionUserId.toString() + " [ " + data + "] " + ":  " + newcommentssave + "\n";
                                    cmtValueText.setValue(append + "\n" + enteredcomment);
                                    commentResponse.setText("Comments Sucessfully Saved");
                                    cmtText.setValue("");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                                    else commentResponse.setText("Invalid Service Name");
                                },
                            });
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                            else commentResponse.setText("Invalid Service Name");
                        },
                    });
                } else commentResponse.setText("Please Select The Unit Number");
            }

            function getComments() {
                var data = unitDataTable.getModel();
                var index = unitDataTable.getContextByIndex(unitDataTable.getSelectedIndex());
                var unitNumber = data.getProperty("UnitKey/UnitNumber", index);
                console.log("unitNumber1", unitNumber);
                if (unitNumber != null && unitNumber != "") {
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
                        success: function(data) {
                            unitKey = data[0].UnitKey.UnitKey;
                            console.log("unitkey", unitKey);
                            cmtValueText.setValue("");
                            var viewData1 = {}; // ,ContextId:{ContextId:true,EmployeeName:true}
                            viewData1.EntityName = "Comments";
                            viewData1.Condition = [{
                                ColumnName: "UnitKey.UnitKey",
                                Value: unitKey
                            }, {
                                ColumnName: "CollectedAt",
                                Value: 'StandardTransactions'
                            }];
                            viewData1.Projection = {
                                Comment: true,
                                CreationTime: true,
                                ContextObj: {
                                    EmployeeName: true
                                }
                            };
                            viewData1.schemaName = schemaPackName;
                            viewData1.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                                        var splittedValue = datevalue.split("T")[0];
                                        var creationDate = new Date(splittedValue);
                                        console.log(creationDate);
                                        var append = finalvalue[i].ContextObj.EmployeeName + " [" + creationDate.toDateString() + "] " + ":  " + finalvalue[i].Comment + "\n";
                                        cmtValueText.setValue(append + "\n" + enteredcomment);
                                    }
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                                    else commentResponse.setText("Invalid Service Name");
                                },
                            });
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                            else commentResponse.setText("Invalid Service Name");
                        },
                    });
                } else serverResponseMLC.setText("Please Select The Unit Number");
            }
            var unitDataTable = sap.ui.getCore().byId("UnitDetailsBMR");
            if (unitDataTable === undefined) unitDataTable = new sap.ui.table.DataTable("UnitDetailsBMR", {
                width: 'auto',
                visibleRowCount: 4,
                selectionMode: sap.ui.table.SelectionMode.Single,
                navigationMode: sap.ui.table.NavigationMode.Scrollbar,
                editable: true,
            });
            unitDataTable.attachRowSelect(function(event) {
                commentUnit.setEnabled(true);
                var rowIndex = event.getParameter("rowContext");
                var status = unitBMRModel.getProperty("Status", rowIndex);
                if (unitBMRModel.getProperty("WorkFlowName", rowIndex) != undefined) {
                    workflow = unitBMRModel.getProperty("WorkFlowName", rowIndex);
                    showWorkflow.setEnabled(true);
                } else {
                    showWorkflow.setEnabled(false);
                }
                if (status == "UNIT_QUEUED") {
                    startUnit.setEnabled(true);
                    holdUnit.setEnabled(false);
                    completeUnit.setEnabled(false);
                    scrapUnit.setEnabled(false);
                    releaseUnit.setEnabled(false);
                } else if (status == "UNIT_STARTED") {
                    startUnit.setEnabled(false);
                    releaseUnit.setEnabled(false);
                    holdUnit.setEnabled(true);
                    completeUnit.setEnabled(true);
                    scrapUnit.setEnabled(true);
                } else if (status == "UNIT_ON_HOLD") {
                    releaseUnit.setEnabled(true);
                    holdUnit.setEnabled(false);
                    completeUnit.setEnabled(false);
                    scrapUnit.setEnabled(false);
                    startUnit.setEnabled(false);
                }
                BMR_UNIT_NUMBER = unitBMRModel.getProperty("UnitKey/UnitNumber", rowIndex);
                SHOPFLOOR_DCS_UNIT_KEY = unitBMRModel.getProperty("UnitKey/UnitKey", rowIndex);
                DCS_PANEL_OBJ1 = createPanelAndView("Data Collection Set1", "com.atachi.base.shopfloor.bmr.Data_Collection");
                dcsViewMLC.removeAllContent();
                dcsViewMLC.setColSpan(11);
                dcsViewMLC.addContent(DCS_PANEL_OBJ1);
                DCS_PANEL_OBJ2 = createPanelAndView("Data Collection Set2", "com.atachi.base.shopfloor.bmr.Data_Collection1");
                dcsViewMLC1.removeAllContent();
                dcsViewMLC1.setColSpan(11);
                dcsViewMLC1.addContent(DCS_PANEL_OBJ12);
                PDS_PANEL_OBJ1 = createPanelAndView("Process Data Set", "com.atachi.base.shopfloor.bmr.ProcessDataSet");
                pdsViewMLC.removeAllContent();
                pdsViewMLC.setColSpan(11);
                pdsViewMLC.addContent(PDS_PANEL_OBJ1);
                LCC_PENAL_OBJ1 = createPanelAndView("Line Clearance Checks", "com.atachi.base.shopfloor.bmr.LCC");
                pdsViewMLC1.removeAllContent();
                pdsViewMLC1.setColSpan(11);
                pdsViewMLC1.addContent(LCC_PENAL_OBJ1);
                YCR_PENAL_OBJ1 = createPanelAndView("Yield calculation and Reconciliation", "com.atachi.base.shopfloor.bmr.YCR");
                clViewMLC.removeAllContent();
                clViewMLC.setColSpan(11);
                clViewMLC.addContent(YCR_PENAL_OBJ1);
            });

            function clearSelection() {
                startUnit.setEnabled(false);
                holdUnit.setEnabled(false);
                completeUnit.setEnabled(false);
                scrapUnit.setEnabled(false);
                releaseUnit.setEnabled(false);
            }
            unitDataTable.removeAllColumns();
            unitDataTable.clearSelection();
            var oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/UnitNumber");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Unit Number"
                }),
                template: oControl,
                width: "150px",
                sortProperty: "UnitKey/UnitNumber",
                filterProperty: "UnitKey/UnitNumber"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/OrderItemObj/OrderKey/OrderNumber");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Order Number"
                }),
                template: oControl,
                width: "100px",
                sortProperty: "UnitKey/OrderItemObj/OrderKey/OrderNumber",
                filterProperty: "UnitKey/OrderItem/OrderKey/OrderNumber"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "UnitKey/OrderItemObj/OrderItemNumber");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Order Item Number"
                }),
                template: oControl,
                width: "150px",
                sortProperty: "UnitKey/OrderItemObj/OrderItemNumber",
                filterProperty: "UnitKey/OrderItemObj/OrderItemNumber"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "WorkFlowName");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Workflow Name"
                }),
                template: oControl,
                width: "150px",
                sortProperty: "WorkFlowName",
                filterProperty: "WorkFlowName"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "CurrentOperationName");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Operation Name"
                }),
                template: oControl,
                width: "110px",
                sortProperty: "CurrentOperationName",
                filterProperty: "CurrentOperationName"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "QtyCreated");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "QtyCreated"
                }),
                template: oControl,
                width: "100px",
                sortProperty: "QtyCreated",
                filterProperty: "QtyCreated"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "QtyStarted");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "QtyStarted"
                }),
                template: oControl,
                width: "100px",
                sortProperty: "QtyStarted",
                filterProperty: "QtyStarted"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Status");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Unit Status"
                }),
                template: oControl,
                width: "110px",
                sortProperty: "Status",
                filterProperty: "Status"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Transactions/EmployeeId");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Employee Id"
                }),
                template: oControl,
                width: "100px",
                sortProperty: "Transactions/EmployeeId",
                filterProperty: "Transactions/EmployeeId"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "CreationTime");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Planned Completion Date"
                }),
                template: oControl,
                width: "150px",
                sortProperty: "CreationTime",
                filterProperty: "CreationTime"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Age");
            unitDataTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Age"
                }),
                template: oControl,
                width: "80px",
                sortProperty: "Age",
                filterProperty: "Age"
            }));
            oController.intializeActions();
            iDCSTab.setEnabled(false);
            startUnit.setEnabled(false);
            completeUnit.setEnabled(false);
            scrapUnit.setEnabled(false);
            releaseUnit.setEnabled(false);
            holdUnit.setEnabled(false);
            commentUnit.setEnabled(false);
            cmtValueText.setEnabled(false);
            var controlsList = [unitNameLabel, oSearch];
            var viewData = {};
            viewData.EntityName = "ConfigurationValues";
            viewData.Condition = [{
                ColumnName: "ConfigurationName",
                Value: configNameGlobal,
                ConType: "and"
            }, {
                ColumnName: "EntityName",
                Value: SHOPFLOOR_OPERATION_NAME,
                ConType: "and"
            }];
            viewData.Projection = {
                AttributeValues: true,
                ConfigurationAttribute: {
                    AttributeType: true
                }
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    var results = data;
                    if (results != null && results.length > 0) {
                        for (var index = 0; index < results.length; index++) {
                            switch (results[index].ConfigurationAttribute.AttributeType) {
                                case 'Button':
                                    console.log("Inside Buttons", results[index].AttributeValues);
                                    var configButtonsString = results[index].AttributeValues;
                                    var buttonsArray = configButtonsString.split(";");
                                    for (var indexInner = 0; indexInner < buttonsArray.length; indexInner++) {
                                        switch (buttonsArray[indexInner]) {
                                            case "Start":
                                                controlsList[controlsList.length] = startUnit;
                                                break;
                                            case "Complete":
                                                controlsList[controlsList.length] = completeUnit;
                                                break;
                                            case "Images":
                                                controlsList[controlsList.length] = imagesUnit;
                                                break;
                                            case "Scrap":
                                                controlsList[controlsList.length] = scrapUnit;
                                                break;
                                            case "Workflow":
                                                controlsList[controlsList.length] = showWorkflow;
                                                break;
                                            case "Hold":
                                                controlsList[controlsList.length] = holdUnit;
                                                break;
                                            case "Release":
                                                controlsList[controlsList.length] = releaseUnit;
                                                break;
                                            default:
                                                console.log("Inside Buttons2", buttonsArray[indexInner]);
                                        }
                                        console.log("Inside Buttons1", buttonsArray);
                                    }
                                    break;
                                case 'ESignature':
                                    console.log("Inside ESignature", results[index].AttributeValues);
                                    if (ACTIVE_CONFIGURATION_OBJ != null && ACTIVE_CONFIGURATION_OBJ.ESignature == "TRUE") {
                                        var tempString = results[index].AttributeValues;
                                        var eSignatureItems = tempString.split(";");
                                        for (var indexInner = 0; indexInner < eSignatureItems.length; indexInner++) {
                                            switch (eSignatureItems[indexInner]) {
                                                case "Start":
                                                    eSignStartFlag = true;
                                                    break;
                                                case "Complete":
                                                    eSignCompleteFlag = true;
                                                    break;
                                                case "Images":
                                                    eSignImagesFlag = true;
                                                    break;
                                                case "Scrap":
                                                    eSignScrapFlag = true;
                                                    break;
                                                case "Workflow":
                                                    eSignWorkflowFlag = true;
                                                    break;
                                                case "Hold":
                                                    eSignHoldFlag = true;
                                                    break;
                                                case "Release":
                                                    eSignReleaseFlag = true;
                                                    break;
                                                default:
                                                    console.log("Inside Buttons2", eSignatureItems[indexInner]);
                                            }
                                            console.log("Inside Buttons1", eSignatureItems);
                                        }
                                    }
                                    break;
                                case 'WorkInstruction':
                                    console.log("Inside WorkInstruction", results[index].AttributeValues);
                                    var strWorkInstruction = results[index].AttributeValues;
                                    workInsList = strWorkInstruction.split(";")
                                    break;
                                default:
                                    console.log(results[index].ConfigurationAttribute.AttributeType + "=" + results[index].AttributeValues);
                            }
                        }
                    }
                    console.log("Before layout", controlsList);
                    layoutUnit.createRow(controlsList[0], controlsList[1], controlsList[2], controlsList[3], controlsList[4], controlsList[5], controlsList[6], controlsList[7], controlsList[8], refreshButton, commentUnit);
                    console.log("After layout", controlsList);
                    // layoutUnit.createRow(refreshButton, commentUnit);
                    var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                    serverResponseMLC.setColSpan(11);
                    serverResponseMLC.addContent(serverResponseTV);
                    layoutUnit.createRow(serverResponseMLC);
                    var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                    unitStatusCellMLC.setColSpan(11);
                    unitStatusCellMLC.addContent(unitDataTable);
                    layoutUnit.createRow(unitStatusCellMLC);
                    // TODO
                    // TODO BMR loading Data
                    var bmrRequest = {};
                    bmrRequest.EntityName = "BmrItem";
                    bmrRequest.Condition = [{
                        ColumnName: "OperationName",
                        Value: SHOPFLOOR_OPERATION_NAME
                    }];
                    bmrRequest.Match = {
                        BmrName: {
                            WorkFlowName: CONTEXT_OBJECT.WorkFlowName
                        }
                    };
                    bmrRequest.schemaName = schemaPackName;
                    bmrRequest.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(bmrRequest),
                        dataType: "json",
                        asynce: false,
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            if (data.length > 0) {
                                bmrObject = data[0];
                                if (bmrObject != null) {
                                    var wiPanel = new sap.ui.commons.Panel();
                                    wiPanel.setTitle(new sap.ui.core.Title({
                                        text: "Work Instructions"
                                    }));
                                    var wiArr = [];
                                    if (bmrObject.WorkInstructionName1 != null && bmrObject.WorkInstructionName1 != "") wiArr[wiArr.length] = bmrObject.WorkInstructionName1;
                                    if (bmrObject.WorkInstructionName2 != null && bmrObject.WorkInstructionName2 != "") wiArr[wiArr.length] = bmrObject.WorkInstructionName2;
                                    var oAttributeMapData = {};
                                    oAttributeMapData.EntityName = "WorkInstruction";
                                    oAttributeMapData.Condition = [{
                                        ColumnName: "WorkInstructionName",
                                        Value: wiArr,
                                        ConType: "or"
                                    }];
                                    oAttributeMapData.schemaName = schemaPackName;
                                    oAttributeMapData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                        contentType: "application/json",
                                        data: JSON.stringify(oAttributeMapData),
                                        dataType: "json",
                                        async: false,
                                        beforeSend: function(data) {
                                            sap.ui.core.BusyIndicator.show(0);
                                        },
                                        complete: function(data) {
                                            sap.ui.core.BusyIndicator.hide();
                                        },
                                        success: function(data) {
                                            for (var wiIndex = 0; wiIndex < data.length; wiIndex++) {
                                                if (data[wiIndex].IsFreeText == "TRUE") {
                                                    var freeTextData = new sap.ui.commons.TextView({
                                                        design: sap.ui.commons.TextViewDesign.H3,
                                                        text: data[wiIndex].FreeTextArea
                                                    });
                                                    var wiPanel = new sap.ui.commons.Panel({
                                                        height: '150px'
                                                    });
                                                    wiPanel.setTitle(new sap.ui.core.Title({
                                                        text: data[wiIndex].WorkInstructionName
                                                    }));
                                                    var wiPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                                    wiPanelMLC.setColSpan(11);
                                                    wiPanel.addContent(freeTextData);
                                                    wiPanelMLC.addContent(wiPanel);
                                                    layoutUnit.createRow(wiPanelMLC);
                                                }
                                            }
                                            layoutUnit.createRow(pdsViewMLC);
                                            layoutUnit.createRow(pdsViewMLC1);
                                            layoutUnit.createRow(clViewMLC);
                                            layoutUnit.createRow(clViewMLC1);
                                        },
                                    });
                                } else {
                                    mbox("INFO", "BMR Configuration Not Available", "Configure BMR Items in Designer Tab");
                                }
                            }
                        }
                    });
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                },
            });

            function validatingImgFields(fileName) {
                console.log("contextTypeSelect.getValue() " + contextTypeSelect.getValue());
                if (uploadErrorVar != 'File size exceeded' && uploadErrorVar != 'Wrong File type' && contextTypeSelect != null && contextTypeSelect.getValue() != '' && contextTypeSelect.getValue() != 'Please Select' && fileName != null && fileName != '') {
                    return true;
                } else if (fileName == null || fileName == '') {
                    mandatoryFieldsVar = 'File upload';
                    return false;
                } else if (contextTypeSelect == null || contextTypeSelect.getValue() == '' || contextTypeSelect.getValue() == 'Please Select') {
                    mandatoryFieldsVar = 'contextTypeSelect';
                    return false;
                } else {
                    return false;
                }
            }
            return layoutUnit;
        } catch (exception) {
            sap.ui.commons.MessageBox.show("Please contact Development Team with snapshot and Exception Details=" + exception.message, "ERROR", "Unknown exception while loading Standard Transactions");
        } finally {}
    }
});