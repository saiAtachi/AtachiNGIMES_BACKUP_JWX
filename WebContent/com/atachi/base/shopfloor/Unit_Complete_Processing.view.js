var reasonCodeDropBox = null;
var defectCodeDropBox = null;
var eSignUserTF = null;

sap.ui
        .jsview(
                "com.atachi.base.shopfloor.Unit_Complete_Processing",
                {

                  getControllerName: function() {
                    return "com.atachi.base.shopfloor.Unit_Complete_Processing";
                  },

                  createContent: function(oController) {

                    var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
                      layoutFixed: true,
                      width: '1070px',
                      columns: 10,
                      widths: ['110px', '160px', '100px', '100px', '100px',
                          '100px', '100px', '100px', '100px', '100px']});

                    var eSignStartFlag = false;
                    var eSignScrapFlag = false;
                    var eSignCompleteFlag = false;
                    var eSignReleaseFlag = false;
                    var eSignShipFlag = false;
                    var eSignHoldFlag = false;
                    var eSignQuarantineFlag = false;

                    var serialNumberValue = 0;

                    var iDCSTab = new sap.ui.commons.Tab();
                    var unitNameLabel = new sap.ui.commons.Label(
                            {text: "Unit Number:"});

                    var oSearch = sap.ui.getCore().byId("unitNumberSF");
                    if (oSearch === undefined)
                      oSearch = new sap.ui.commons.SearchField("unitNumberSF",
                              {enableListSuggest: false, enableClear: true,
                                startSuggestion: 0,

                              });
                    var serverResponseTV = sap.ui.getCore().byId(
                            "serverResponseTV");
                    if (serverResponseTV === undefined)
                      serverResponseTV = new sap.ui.commons.TextView(
                              "serverResponseTV", {tooltip: "Results"});
                    serverResponseTV.setText("");

                    var eSignResponseTV = new sap.ui.commons.TextView();

                    var unitDialog = new sap.ui.commons.Dialog();
                    unitDialog.setKeepInWindow(true);

                    unitDialog.setWidth("500px");
                    unitDialog.setHeight("300px");

                    unitDialog.setAutoClose(true);

                    unitDialog.addButton(buttonClose);
                    var buttonClose = new sap.ui.commons.Button({text: "Close",
                      press: closeDialog});
                    unitDialog.setDefaultButton(buttonClose);

                    var eSignUserLabel = new sap.ui.commons.Label({
                      text: "User ID :", labelFor: "eSignUserTF"});
                    eSignUserTF = new sap.ui.commons.TextField();

                    var eSignPasswordLabel = new sap.ui.commons.Label({
                      text: "Password :", labelFor: "eSignPasswordTF"});
                    var eSignPasswordTF = new sap.ui.commons.PasswordField();
                    var eSignButton = new sap.ui.commons.Button(
                            {text: "Sign In"});

                    var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout(
                            {layoutFixed: true, width: '490px', columns: 3,
                              widths: ['150px', '160px', '180px']});
                    unitDialog.addContent(unitDialogLayout);
                    function addESignatureContents() {
                      unitDialogLayout.removeAllRows();
                      eSignUserTF.setValue("");
                      eSignPasswordTF.setValue("");
                      eSignResponseTV.setText("");
                      unitDialog.setTitle("Electronic Signature Required");
                      unitDialogLayout.createRow(eSignUserLabel, eSignUserTF);
                      unitDialogLayout.createRow(eSignPasswordLabel,
                              eSignPasswordTF);
                      unitDialogLayout.createRow(
                              new sap.ui.commons.layout.MatrixLayoutCell(),
                              eSignButton);
                      var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell()
                              .setColSpan(3);
                      unitDialogLayout.createRow(eSignResponseCell
                              .addContent(eSignResponseTV));
                      unitDialog.open();
                    }
                    // Start unit functionality
                    var startUnit = new sap.ui.commons.Button(
                            {
                              text: "Start",
                              // press: oController.startUnit
                              press: function() {
                                eSignButton = null;
                                eSignButton = new sap.ui.commons.Button(
                                        {text: "Sign In"});
                                if (eSignStartFlag) {
                                  addESignatureContents();

                                  eSignButton
                                          .attachPress(function() {
                                            var eSignData = {};
                                            var userid = eSignUserTF.getValue();
                                            var password = eSignPasswordTF
                                                    .getValue();

                                            if (userid == '') {
                                              eSignResponseTV
                                                      .setText(ValidationMessages.ATA_004_USER_ID_EMPTY);

                                            } else {
                                              if (password == '') {
                                                eSignResponseTV
                                                        .setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                              } else {
                                                eSignData.userid = userid;
                                                eSignData.password = password;

                                                capaModel
                                                        .create(
                                                                "/eSignAuthenticate",
                                                                eSignData,
                                                                null,

                                                                // Dispay the
                                                                // response for
                                                                // the
                                                                // action
                                                                function(
                                                                        result,
                                                                        response) {
                                                                  console
                                                                          .log(
                                                                                  "Esign Respose: ",
                                                                                  result);
                                                                  eSignResponseTV
                                                                          .setText("Esign Respose: "
                                                                                  + result);
                                                                  if (typeof result === "undefined") {

                                                                    eSignResponseTV
                                                                            .setText("Soming went wrong...Check with Administrator");
                                                                    console
                                                                            .log("Soming went wrong...Check with Administrator");
                                                                  } else {

                                                                    if (result === "loginSuccess") {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                      oController
                                                                              .startUnit();
                                                                      unitDialog
                                                                              .close();

                                                                    } else {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                    }
                                                                  }
                                                                },
                                                                function(
                                                                        response) {

                                                                  eSignResponseTV
                                                                          .setText("Server Failure-"
                                                                                  + response);
                                                                  console
                                                                          .log("Server Failure-"
                                                                                  + response);
                                                                });
                                              }

                                            }
                                          });

                                } else {
                                  oController.startUnit();
                                }
                              }

                            });

                    var refreshButton = new sap.ui.commons.Button({
                      text: "Refresh", press: refreshUnitTable});

                    var reasonCodeLabel = new sap.ui.commons.Label({
                      text: "Select Reason Code:",
                      labelFor: "reasonCodeDropbox"});

                    var defectCodeLabel = new sap.ui.commons.Label({
                      text: "Select Defect Code:",
                      labelFor: "defectCodeDropbox"});

                    reasonCodeDropBox = new sap.ui.commons.DropdownBox(
                            {maxPopupItems: 8});

                    defectCodeDropBox = new sap.ui.commons.DropdownBox(
                            {maxPopupItems: 8});
                    defectCodeDropBox.addItem(new sap.ui.core.ListItem(
                            {text: "NA"}));
                    var reasonCodeTemplate = new sap.ui.core.ListItem(
                            {text: "{reasonCodeNameList>ReasonCodesName}"});
                    var defectReasonCodeTemplate = new sap.ui.core.ListItem(
                            {text: "{defectReasonCodeNameList>ReasonCodesName}"});
                    reasonCodeDropBox
                            .attachChange(function() {
                              var defectCodeDBModel = new sap.ui.model.json.JSONModel();
                              $
                                      .get(
                                              capaService
                                                      + "/ReasonCodesByCategoryNA(categoryParam='DEFECT',operationParam='"
                                                      + SHOPFLOOR_OPERATION_NAME
                                                      + "')",
                                              function(data) {
                                                defectCodeDBModel
                                                        .setData({reasonCodeNameList: data});
                                                console.log('cols-'
                                                        + defectCodeDBModel
                                                                .getJSON());
                                                sap.ui
                                                        .getCore()
                                                        .setModel(
                                                                defectCodeDBModel,
                                                                "defectReasonCodeNameList");

                                                unitDialogLayout
                                                        .removeRow(saveHoldReasonCodes);

                                                defectCodeDropBox
                                                        .bindItems(
                                                                "defectReasonCodeNameList>/reasonCodeNameList/d/results",
                                                                defectReasonCodeTemplate);

                                                defectCodeDropBox
                                                        .setValue("NA");
                                                unitDialogLayout.createRow(
                                                        defectCodeLabel,
                                                        defectCodeDropBox);
                                                unitDialogLayout
                                                        .createRow(saveCompleteReasonCodes);

                                                console.log('values binded');
                                              }, "json");

                            });

                    var saveHoldReasonCodes = new sap.ui.commons.Button({
                      text: "Hold Unit", press: function() {
                        oController.holdUnit();
                        unitDialog.close();
                      }});

                    var saveScrapReasonCodes = new sap.ui.commons.Button({
                      text: "Scrap Unit", press: function() {
                        oController.scrapUnit();
                        unitDialog.close();
                      }});

                    var holdUnit = new sap.ui.commons.Button(
                            {
                              text: "Hold",
                              press: function() {
                                eSignButton = null;
                                eSignButton = new sap.ui.commons.Button(
                                        {text: "Sign In"});

                                if (eSignHoldFlag) {

                                  addESignatureContents();
                                  eSignButton
                                          .attachPress(function() {
                                            var eSignData = {};
                                            var userid = eSignUserTF.getValue();
                                            var password = eSignPasswordTF
                                                    .getValue();

                                            if (userid == '') {
                                              eSignResponseTV
                                                      .setText(ValidationMessages.ATA_004_USER_ID_EMPTY);

                                            } else {
                                              if (password == '') {
                                                eSignResponseTV
                                                        .setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                              } else {
                                                eSignData.userid = userid;
                                                eSignData.password = password;

                                                capaModel
                                                        .create(
                                                                "/eSignAuthenticate",
                                                                eSignData,
                                                                null,

                                                                // Dispay the
                                                                // response for
                                                                // the
                                                                // action
                                                                function(
                                                                        result,
                                                                        response) {
                                                                  console
                                                                          .log(
                                                                                  "Esign Respose: ",
                                                                                  result);
                                                                  eSignResponseTV
                                                                          .setText("Esign Respose: "
                                                                                  + result);
                                                                  if (typeof result === "undefined") {

                                                                    eSignResponseTV
                                                                            .setText("Soming went wrong...Check with Administrator");
                                                                    console
                                                                            .log("Soming went wrong...Check with Administrator");
                                                                  } else {

                                                                    if (result === "loginSuccess") {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                      holdUnitAction();

                                                                    } else {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                    }
                                                                  }
                                                                },
                                                                function(
                                                                        response) {

                                                                  eSignResponseTV
                                                                          .setText("Server Failure-"
                                                                                  + response);
                                                                  console
                                                                          .log("Server Failure-"
                                                                                  + response);
                                                                });
                                              }

                                            }
                                          });

                                } else {
                                  unitDialog.setTitle("Reason Codes");
                                  holdUnitAction();
                                  unitDialog.open();
                                }
                              }});

                    function holdUnitAction() {
                      var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                      $
                              .get(
                                      capaService
                                              + "/ReasonCodesByCategory(categoryParam='HOLD',operationParam='"
                                              + SHOPFLOOR_OPERATION_NAME + "')",
                                      function(data) {
                                        reasonCodeComboModel
                                                .setData({reasonCodeNameList: data});
                                        console.log('cols-'
                                                + reasonCodeComboModel
                                                        .getJSON());
                                        sap.ui.getCore().setModel(
                                                reasonCodeComboModel,
                                                "reasonCodeNameList");

                                        reasonCodeDropBox
                                                .bindItems(
                                                        "reasonCodeNameList>/reasonCodeNameList/d/results",
                                                        reasonCodeTemplate);
                                        // reasonCodeDropBox.addItem(new
                                        // sap.ui.core.ListItem({text:"NA"}));
                                        unitDialogLayout.removeAllRows();
                                        unitDialogLayout.createRow(
                                                reasonCodeLabel,
                                                reasonCodeDropBox);
                                        unitDialogLayout
                                                .createRow(saveHoldReasonCodes);

                                        console.log('values binded');
                                      }, "json");

                    }

                    var saveCompleteReasonCodes = new sap.ui.commons.Button({
                      text: "Complete Unit", press: function() {
                        oController.completeUnit();
                        unitDialog.close();
                      }});

                    var completeUnit = new sap.ui.commons.Button(
                            {
                              text: "Complete",
                              press: function() {

                                if (eSignCompleteFlag) {
                                  eSignButton = null;
                                  eSignButton = new sap.ui.commons.Button(
                                          {text: "Sign In"});
                                  addESignatureContents();
                                  eSignButton
                                          .attachPress(function() {
                                            var eSignData = {};
                                            var userid = eSignUserTF.getValue();
                                            var password = eSignPasswordTF
                                                    .getValue();

                                            if (userid == '') {
                                              eSignResponseTV
                                                      .setText(ValidationMessages.ATA_004_USER_ID_EMPTY);

                                            } else {
                                              if (password == '') {
                                                eSignResponseTV
                                                        .setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                              } else {
                                                eSignData.userid = userid;
                                                eSignData.password = password;

                                                capaModel
                                                        .create(
                                                                "/eSignAuthenticate",
                                                                eSignData,
                                                                null,

                                                                // Dispay the
                                                                // response for
                                                                // the
                                                                // action
                                                                function(
                                                                        result,
                                                                        response) {
                                                                  console
                                                                          .log(
                                                                                  "Esign Respose: ",
                                                                                  result);
                                                                  eSignResponseTV
                                                                          .setText("Esign Respose: "
                                                                                  + result);
                                                                  if (typeof result === "undefined") {

                                                                    eSignResponseTV
                                                                            .setText("Soming went wrong...Check with Administrator");
                                                                    console
                                                                            .log("Soming went wrong...Check with Administrator");
                                                                  } else {

                                                                    if (result === "loginSuccess") {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                      completeUnitAction();

                                                                    } else {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                    }
                                                                  }
                                                                },
                                                                function(
                                                                        response) {

                                                                  eSignResponseTV
                                                                          .setText("Server Failure-"
                                                                                  + response);
                                                                  console
                                                                          .log("Server Failure-"
                                                                                  + response);
                                                                });
                                              }

                                            }
                                          });

                                } else {
                                  unitDialog.setTitle("Reason Codes");
                                  completeUnitAction();
                                  unitDialog.open();
                                }

                              }});

                    function completeUnitAction() {

                      reasonCodeDropBox.removeAllItems();
                      $
                              .get(
                                      capaService
                                              + "/getCompletionReasons(workflowNameParam='"
                                              + WORKFLOW_NAME
                                              + "',operationNameParam='"
                                              + SHOPFLOOR_OPERATION_NAME + "')",
                                      function(data) {

                                        if (data.d.results != null) {
                                          if (data.d.results.RightMiddleReason != null
                                                  && data.d.results.RightMiddleReason != "") {
                                            $
                                                    .get(
                                                            capaService
                                                                    + "/getTargetOperationName(workflowNameParam='"
                                                                    + WORKFLOW_NAME
                                                                    + "',operationNameParam='"
                                                                    + SHOPFLOOR_OPERATION_NAME
                                                                    + "',sourceConnectTypeParam='RightMiddle')",
                                                            function(innerData) {
                                                              if (innerData.d.results.TargetOperationName != null
                                                                      && innerData.d.results.TargetOperationName != "")
                                                                reasonCodeDropBox
                                                                        .addItem(new sap.ui.core.ListItem(
                                                                                {text: data.d.results.RightMiddleReason}));
                                                              if (data.d.results.TopCenterReason != null
                                                                      && data.d.results.TopCenterReason != "") {
                                                                $
                                                                        .get(
                                                                                capaService
                                                                                        + "/getTargetOperationName(workflowNameParam='"
                                                                                        + WORKFLOW_NAME
                                                                                        + "',operationNameParam='"
                                                                                        + SHOPFLOOR_OPERATION_NAME
                                                                                        + "',sourceConnectTypeParam='TopCenter')",
                                                                                function(
                                                                                        innerData1) {
                                                                                  if (innerData1.d.results != null
                                                                                          && innerData1.d.results.TargetOperationName != null
                                                                                          && innerData1.d.results.TargetOperationName != "")
                                                                                    reasonCodeDropBox
                                                                                            .addItem(new sap.ui.core.ListItem(
                                                                                                    {text: data.d.results.TopCenterReason}));

                                                                                  unitDialogLayout
                                                                                          .removeAllRows();
                                                                                  unitDialogLayout
                                                                                          .createRow(
                                                                                                  reasonCodeLabel,
                                                                                                  reasonCodeDropBox);
                                                                                  unitDialogLayout
                                                                                          .createRow(saveCompleteReasonCodes);

                                                                                },
                                                                                "json");
                                                              } else {

                                                                unitDialogLayout
                                                                        .removeAllRows();
                                                                unitDialogLayout
                                                                        .createRow(
                                                                                reasonCodeLabel,
                                                                                reasonCodeDropBox);
                                                                unitDialogLayout
                                                                        .createRow(saveCompleteReasonCodes);

                                                              }

                                                            }, "json");
                                          } else {

                                            unitDialogLayout.removeAllRows();
                                            unitDialogLayout.createRow(
                                                    reasonCodeLabel,
                                                    reasonCodeDropBox);
                                            unitDialogLayout
                                                    .createRow(saveCompleteReasonCodes);

                                          }

                                        } else {

                                          unitDialogLayout.removeAllRows();
                                          unitDialogLayout.createRow(
                                                  reasonCodeLabel,
                                                  reasonCodeDropBox);
                                          unitDialogLayout
                                                  .createRow(saveCompleteReasonCodes);

                                        }

                                      }, "json");

                    }
                    var scrapUnit = new sap.ui.commons.Button(
                            {
                              text: "Scrap",
                              press: function() {

                                if (eSignScrapFlag) {
                                  eSignButton = null;
                                  eSignButton = new sap.ui.commons.Button(
                                          {text: "Sign In"});
                                  addESignatureContents();

                                  eSignButton
                                          .attachPress(function() {
                                            var eSignData = {};
                                            var userid = eSignUserTF.getValue();
                                            var password = eSignPasswordTF
                                                    .getValue();

                                            if (userid == '') {
                                              eSignResponseTV
                                                      .setText(ValidationMessages.ATA_004_USER_ID_EMPTY);

                                            } else {
                                              if (password == '') {
                                                eSignResponseTV
                                                        .setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                              } else {
                                                eSignData.userid = userid;
                                                eSignData.password = password;

                                                capaModel
                                                        .create(
                                                                "/eSignAuthenticate",
                                                                eSignData,
                                                                null,

                                                                // Dispay the
                                                                // response for
                                                                // the
                                                                // action
                                                                function(
                                                                        result,
                                                                        response) {
                                                                  console
                                                                          .log(
                                                                                  "Esign Respose: ",
                                                                                  result);
                                                                  eSignResponseTV
                                                                          .setText("Esign Respose: "
                                                                                  + result);
                                                                  if (typeof result === "undefined") {

                                                                    eSignResponseTV
                                                                            .setText("Soming went wrong...Check with Administrator");
                                                                    console
                                                                            .log("Soming went wrong...Check with Administrator");
                                                                  } else {

                                                                    if (result === "loginSuccess") {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                      scapUnitAction();

                                                                    } else {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                    }
                                                                  }
                                                                },
                                                                function(
                                                                        response) {

                                                                  eSignResponseTV
                                                                          .setText("Server Failure-"
                                                                                  + response);
                                                                  console
                                                                          .log("Server Failure-"
                                                                                  + response);
                                                                });
                                              }

                                            }
                                          });

                                } else {
                                  unitDialog.setTitle("Reason Codes");
                                  scapUnitAction();
                                  unitDialog.open();
                                }

                              }});

                    var shipUnit = new sap.ui.commons.Button({text: "Ship"

                    });

                    var quarantineUnit = new sap.ui.commons.Button(
                            {text: "Quarantine",
                            // press : oController.getContext
                            });

                    var saveReleaseReasonCodes = new sap.ui.commons.Button({
                      text: "Release Unit", press: function() {
                        oController.releaseUnit();
                        unitDialog.close();
                      }});

                    var releaseUnit = new sap.ui.commons.Button(
                            {
                              text: "Release",
                              press: function() {

                                if (eSignReleaseFlag) {
                                  eSignButton = null;
                                  eSignButton = new sap.ui.commons.Button(
                                          {text: "Sign In"});
                                  addESignatureContents();
                                  eSignButton
                                          .attachPress(function() {
                                            var eSignData = {};
                                            var userid = eSignUserTF.getValue();
                                            var password = eSignPasswordTF
                                                    .getValue();

                                            if (userid == '') {
                                              eSignResponseTV
                                                      .setText(ValidationMessages.ATA_004_USER_ID_EMPTY);

                                            } else {
                                              if (password == '') {
                                                eSignResponseTV
                                                        .setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                                              } else {
                                                eSignData.userid = userid;
                                                eSignData.password = password;

                                                capaModel
                                                        .create(
                                                                "/eSignAuthenticate",
                                                                eSignData,
                                                                null,

                                                                // Dispay the
                                                                // response for
                                                                // the
                                                                // action
                                                                function(
                                                                        result,
                                                                        response) {
                                                                  console
                                                                          .log(
                                                                                  "Esign Respose: ",
                                                                                  result);
                                                                  eSignResponseTV
                                                                          .setText("Esign Respose: "
                                                                                  + result);
                                                                  if (typeof result === "undefined") {

                                                                    eSignResponseTV
                                                                            .setText("Soming went wrong...Check with Administrator");
                                                                    console
                                                                            .log("Soming went wrong...Check with Administrator");
                                                                  } else {

                                                                    if (result === "loginSuccess") {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                      releaseUnitAction();

                                                                    } else {
                                                                      eSignResponseTV
                                                                              .setText("Esign Respose: "
                                                                                      + result);
                                                                    }
                                                                  }
                                                                },
                                                                function(
                                                                        response) {

                                                                  eSignResponseTV
                                                                          .setText("Server Failure-"
                                                                                  + response);
                                                                  console
                                                                          .log("Server Failure-"
                                                                                  + response);
                                                                });
                                              }

                                            }
                                          });

                                } else {
                                  unitDialog.setTitle("Reason Codes");
                                  releaseUnitAction();
                                  unitDialog.open();
                                }
                              }});

                    function releaseUnitAction() {
                      var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                      $
                              .get(
                                      capaService
                                              + "/ReasonCodesByCategory(categoryParam='RELEASE',operationParam='"
                                              + SHOPFLOOR_OPERATION_NAME + "')",
                                      function(data) {
                                        reasonCodeComboModel
                                                .setData({reasonCodeNameList: data});
                                        console.log('cols-'
                                                + reasonCodeComboModel
                                                        .getJSON());
                                        sap.ui.getCore().setModel(
                                                reasonCodeComboModel,
                                                "reasonCodeNameList");

                                        reasonCodeDropBox
                                                .bindItems(
                                                        "reasonCodeNameList>/reasonCodeNameList/d/results",
                                                        reasonCodeTemplate);
                                        // reasonCodeDropBox.addItem(new
                                        // sap.ui.core.ListItem({text:"NA"}));
                                        unitDialogLayout.removeAllRows();
                                        unitDialogLayout.createRow(
                                                reasonCodeLabel,
                                                reasonCodeDropBox);
                                        unitDialogLayout
                                                .createRow(saveReleaseReasonCodes);
                                        console.log('values binded');
                                      }, "json");

                    }

                    function scapUnitAction() {
                      var reasonCodeComboModel = new sap.ui.model.json.JSONModel();
                      $
                              .get(
                                      capaService
                                              + "/ReasonCodesByCategory(categoryParam='SCRAP',operationParam='"
                                              + SHOPFLOOR_OPERATION_NAME + "')",
                                      function(data) {
                                        reasonCodeComboModel
                                                .setData({reasonCodeNameList: data});
                                        console.log('cols-'
                                                + reasonCodeComboModel
                                                        .getJSON());
                                        sap.ui.getCore().setModel(
                                                reasonCodeComboModel,
                                                "reasonCodeNameList");

                                        reasonCodeDropBox
                                                .bindItems(
                                                        "reasonCodeNameList>/reasonCodeNameList/d/results",
                                                        reasonCodeTemplate);
                                        // reasonCodeDropBox.addItem(new
                                        // sap.ui.core.ListItem({text:"NA"}));
                                        unitDialogLayout.removeAllRows();
                                        unitDialogLayout.createRow(
                                                reasonCodeLabel,
                                                reasonCodeDropBox);
                                        unitDialogLayout
                                                .createRow(saveScrapReasonCodes);

                                        console.log('values binded');
                                      }, "json");
                    }

                    var unitCompletionDialog = new sap.ui.commons.Dialog(
                             {modal: true
                                                           
                            });
                    unitCompletionDialog.setKeepInWindow(true);
                    unitCompletionDialog.setWidth("500px");
                    unitCompletionDialog.setHeight("300px");
                    unitCompletionDialog.setAutoClose(false);
                    var buttonClose = new sap.ui.commons.Button({text: "Close",
                      press: closeDialog});
                    unitCompletionDialog.setDefaultButton(buttonClose);
                    function closeDialog(oControlEvent) {
                      oControlEvent.getSource().getParent().close();
                    }

                    var unitCompletionDialogLayout = new sap.ui.commons.layout.MatrixLayout(
                            {layoutFixed: true, width: '490px', columns: 3,
                              widths: ['150px', '160px', '180px']});
                    unitCompletionDialog.addContent(unitCompletionDialogLayout);
                    // showHeader : false,
                    // unitCompletionDialog.showHeader(false);
                    /*
                     * var unitCompletionbuttonClose = new
                     * sap.ui.commons.Button({text: "Close",press:function(){
                     * unitCompletionDialog.destroyContent();
                     * unitCompletionDialog.removeAllContent(); //closeDialog1;
                     * }});
                     * 
                     * 
                     * function closeDialog1(oControlEvent) {
                     * unitCompletionDialog.destroyContent();
                     * unitCompletionDialog.removeAllContent();
                     * oControlEvent.getSource().getParent().close(); }
                     */
                    // unitCompletionDialog.setDefaultButton(unitCompletionbuttonClose);

                    var cmtText = sap.ui.getCore().byId("newcommentId");
                    if (cmtText === undefined)
                      cmtText = new sap.ui.commons.TextArea({
                        id: 'newcommentId', tooltip: 'Comments Area',
                        width: '450px'});

                    var cmtValueText = sap.ui.getCore().byId(
                            "existingcommentId");
                    if (cmtValueText === undefined) {
                      cmtValueText = new sap.ui.commons.TextArea({
                        id: 'existingcommentId', tooltip: 'Overall Comments',
                        width: '450px', height: '150px'});
                    }
                    var saveCmt = new sap.ui.commons.Button({
                      text: "Save Comments", press: function() {
                        oController.unitComments();

                      }

                    });
                    var cancelCmt = new sap.ui.commons.Button({
                      text: "Cancel Comments", press: function() {
                        cmtText.setValue("");
                        commentResponse.setText("");
                        unitCompletionDialog.close();
                      }});

                    commentResponse = sap.ui.getCore()
                            .byId("commentResponseId");
                    if (commentResponse === undefined)
                      commentResponse = new sap.ui.commons.TextView(
                              "commentResponseId", {tooltip: "Results"});

                    var commentUnit = sap.ui.getCore().byId("commentUnitId");
                    if (commentUnit === undefined)
                      commentUnit = new sap.ui.commons.Button(
                              {
                                text: "Comments",
                                press: function() {
                                  unitCompletionDialog
                                          .setTitle("Enter Your Comments");
                                  var addCell = new sap.ui.commons.layout.MatrixLayoutCell()
                                          .setColSpan(3);
                                  unitCompletionDialogLayout.createRow(addCell
                                          .addContent(cmtValueText));
                                  unitCompletionDialogLayout.createRow(addCell
                                          .addContent(cmtText));
                                  unitCompletionDialogLayout.createRow(addCell
                                          .addContent(saveCmt));
                                  unitCompletionDialogLayout.createRow(addCell
                                          .addContent(cancelCmt));
                                  unitCompletionDialogLayout.createRow(addCell
                                          .addContent(commentResponse));
                                  cmtValueText.setValue("");
                                  commentResponse.setText("");
                                  unitCompletionDialog.open();
                                  getComments();
                                }});

                    function getComments() {
                      var oTable = sap.ui.getCore().byId("UnitDetails");
                      var data = oTable.getModel();
                      var index = oTable.getContextByIndex(oTable
                              .getSelectedIndex());
                      var unitNumber = data.getProperty("UnitNumber", index);
                      var unitKey;
                      $
                              .get(
                                      capaService
                                              + "/getUnitKeyByUnitNumber(unitNumber='"
                                              + unitNumber + "')",
                                      function(data) {
                                        unitKey = data.d.results[0].UnitKey;
                                        // cmtValueText.setValue("");
                                        $
                                                .get(
                                                        capaService
                                                                + "/commentByUnitKey(unitKeyParam='"
                                                                + unitKey
                                                                + "',collectedParam='UNIT PROCESSING')",
                                                        function(unitvalue) {
                                                          for (var i = 0; unitvalue.d.results.length > i; i++) {
                                                            var enteredcomment = cmtValueText
                                                                    .getValue();
                                                            var datevalue = unitvalue.d.results[i].CreationTime;
                                                            var splittedValue = datevalue
                                                                    .split("(")[1]
                                                                    .split(")")[0];
                                                            var creationDate = new Date(
                                                                    parseInt(splittedValue));
                                                            var append = unitvalue.d.results[i].EmployeeName
                                                                    .toString()
                                                                    + ":  "
                                                                    + unitvalue.d.results[i].Comment
                                                                    + "   [creationtime:"
                                                                    + creationDate
                                                                            .toDateString()
                                                                    + "]"
                                                                    + "\n";
                                                            console
                                                                    .log(append
                                                                            + ","
                                                                            + enteredcomment);
                                                            cmtValueText
                                                                    .setValue(append
                                                                            + "\n"
                                                                            + enteredcomment);

                                                          }
                                                        });

                                      });

                    }

                    var unitDataTable = sap.ui.getCore().byId("UnitDetails");
                    if (unitDataTable === undefined)
                      unitDataTable = new sap.ui.table.DataTable("UnitDetails",

                      {width: '1060px', visibleRowCount: 5,
                        selectionMode: sap.ui.table.SelectionMode.Single,
                        editable: true,

                      });

                    unitDataTable.attachRowSelect(function() {
                      startUnit.setEnabled(true);
                      completeUnit.setEnabled(true);
                      scrapUnit.setEnabled(true);
                      quarantineUnit.setEnabled(true);
                      releaseUnit.setEnabled(true);
                      shipUnit.setEnabled(true);
                      holdUnit.setEnabled(true);
                      iDCSTab.setEnabled(true);
                      commentUnit.setEnabled(true);
                      initializeGrid();

                    });
                    unitDataTable.removeAllColumns();
                    unitDataTable.clearSelection();
                    var oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "UnitNumber");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label({text: "Unit Number"}),
                      template: oControl, sortProperty: "UnitNumber",
                      filterProperty: "UnitNumber"}));

                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "OrderNumber");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label({text: "Order Number"}),
                      template: oControl, sortProperty: "OrderNumber",
                      filterProperty: "OrderNumber"}));

                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "OrderItemNumber");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label(
                              {text: "Order Item Number"}), template: oControl,
                      sortProperty: "OrderItemNumber",
                      filterProperty: "OrderItemNumber"}));

                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "Status");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label({text: "Unit Status"}),
                      template: oControl, sortProperty: "Status",
                      filterProperty: "Status"}));

                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "PlannedCompletionDate");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label(
                              {text: "Planned Completion Date"}),
                      template: oControl,
                      sortProperty: "PlannedCompletionDate",
                      filterProperty: "PlannedCompletionDate"}));

                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "CurrentOperationName");
                    unitDataTable.addColumn(new sap.ui.table.Column(
                            {
                              label: new sap.ui.commons.Label(
                                      {text: "Operation Name"}),
                              template: oControl,
                              sortProperty: "CurrentOperationName",
                              filterProperty: "CurrentOperationName"}));
                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "QtyCreated");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label({text: "QtyCreated"}),
                      template: oControl, sortProperty: "QtyCreated",
                      filterProperty: "QtyCreated"}));
                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "QtyStarted");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label({text: "QtyStarted"}),
                      template: oControl, sortProperty: "QtyStarted",
                      filterProperty: "QtyStarted"}));
                    /*
                     * oControl = new sap.ui.commons.TextView().bindProperty(
                     * "text", "PartName"); unitDataTable.addColumn(new
                     * sap.ui.table.Column({ label: new
                     * sap.ui.commons.Label({text: "Part Name"}), template:
                     * oControl, sortProperty: "PartName", filterProperty:
                     * "PartName"})); oControl = new
                     * sap.ui.commons.TextView().bindProperty( "text",
                     * "PartRevision"); unitDataTable.addColumn(new
                     * sap.ui.table.Column({ label: new
                     * sap.ui.commons.Label({text: "Part Revision"}), template:
                     * oControl, sortProperty: "PartRevision", filterProperty:
                     * "PartRevision"}));
                     * 
                     * oControl = new sap.ui.commons.TextView().bindProperty(
                     * "text", "BomName"); unitDataTable.addColumn(new
                     * sap.ui.table.Column({ label: new
                     * sap.ui.commons.Label({text: "Bom Name"}), template:
                     * oControl, sortProperty: "BomName", filterProperty:
                     * "BomName"})); oControl = new
                     * sap.ui.commons.TextView().bindProperty( "text",
                     * "BomRevision"); unitDataTable.addColumn(new
                     * sap.ui.table.Column({ label: new
                     * sap.ui.commons.Label({text: "Bom Revision"}), template:
                     * oControl, sortProperty: "BomRevision", filterProperty:
                     * "BomRevision"}));
                     */
                    oControl = new sap.ui.commons.TextView().bindProperty(
                            "text", "EmployeeId");
                    unitDataTable.addColumn(new sap.ui.table.Column({
                      label: new sap.ui.commons.Label({text: "Employee Id"}),
                      template: oControl, sortProperty: "EmployeeId",
                      filterProperty: "EmployeeId"}));

                    // Data Collection Set and Consumption Tabs

                    var dcsDataTable = sap.ui.getCore().byId("dcsDataTable");
                    if (dcsDataTable === undefined)
                      dcsDataTable = new sap.ui.table.DataTable("dcsDataTable",

                      {width: '1050px', visibleRowCount: 5,
                        selectionMode: sap.ui.table.SelectionMode.Single,
                        editable: true,});

                    var runtimeDCS = null;

                    var dcsName = '';

                    var dcsModel = new sap.ui.model.json.JSONModel();
                    var dateAttributes = [];

                    var shopFloorTabStrip = new sap.ui.commons.TabStrip();

                    shopFloorTabStrip.setWidth("1060px");
                    shopFloorTabStrip.setHeight("300px");
                    shopFloorTabStrip.attachClose(function(oEvent) {
                      var oTabStrip = oEvent.oSource;
                      oTabStrip.closeTab(oEvent.getParameter("index"));
                    });

                    function initializeGrid() {

                      if (SHOPFLOOR_DCS_UNIT_KEY != null) {

                        $
                                .get(
                                        capaService
                                                + "/DCSAttributesView(dcsNameParam='"
                                                + dcsName + "')",
                                        function(data) {
                                          var dcsCols = data;
                                          if (data.d.results != null
                                                  && data.d.results.length > 0) {

                                            var firstColumn = {"d": {"results": [{
                                              "AttributeName": "SerialNumber",
                                              "ModifiedAttributeName": "SerialNumber"

                                            }]}};
                                            for (var index = 0; dcsCols.d.results.length > index; index++) {
                                              var currentRow = dcsCols.d.results[index];
                                              if (currentRow.AttributeName != null
                                                      && currentRow.LowerLimit != null
                                                      && currentRow.UpperLimit != null) {
                                                dcsCols.d.results[index].ModifiedAttributeName = currentRow.AttributeName
                                                        + "["
                                                        + currentRow.LowerLimit
                                                        + " - "
                                                        + currentRow.UpperLimit
                                                        + ","
                                                        + "Def:"
                                                        + currentRow.DefaultValue
                                                        + "]";
                                                firstColumn.d.results
                                                        .push(dcsCols.d.results[index]);
                                              } else if (currentRow.AttributeName != null) {
                                                dcsCols.d.results[index].ModifiedAttributeName = currentRow.AttributeName
                                                        + "["
                                                        + "Def:"
                                                        + currentRow.DefaultValue
                                                        + "]";
                                                firstColumn.d.results
                                                        .push(dcsCols.d.results[index]);
                                              }

                                              if (currentRow.AttributeType != null
                                                      && currentRow.AttributeType == "LocalDate")

                                              {
                                                dateAttributes[dateAttributes.length] = currentRow.AttributeName;
                                              }
                                            }
                                            dcsCols = firstColumn;
                                            runtimeDCS = dcsCols.d.results;
                                            console.log("dcsCols", dcsCols);

                                            $
                                                    .get(
                                                            capaService
                                                                    + "/"
                                                                    + "DCSView"
                                                                    + dcsName
                                                                    + "(unitKeyParam="
                                                                    + SHOPFLOOR_DCS_UNIT_KEY
                                                                    + ")",
                                                            function(data) {

                                                              for (var i = 0; i < data.d.results.length; i++) {

                                                                for (key in data.d.results[i]) {
                                                                  var textValue = data.d.results[i][key];

                                                                  if (typeof textValue !== "object"
                                                                          && typeof textValue === "string"
                                                                          && textValue
                                                                                  .indexOf("/Date(") > -1) {

                                                                    var startIndex = textValue
                                                                            .indexOf("(");
                                                                    var endIndex = textValue
                                                                            .indexOf(")");
                                                                    var tempValue = textValue
                                                                            .substring(
                                                                                    startIndex + 1,
                                                                                    endIndex);
                                                                    var tempDate = new Date(
                                                                            parseInt(tempValue));

                                                                    data.d.results[i][key] = tempDate
                                                                            .toDateString();
                                                                  }
                                                                }
                                                              }

                                                              console
                                                                      .log(
                                                                              "dcsVals",
                                                                              data);
                                                              dcsModel
                                                                      .setData({
                                                                        dcsCols: dcsCols,
                                                                        dcsRows: data});

                                                              dcsDataTable
                                                                      .setModel(dcsModel);
                                                              if (dcsCols.d.results.length > 7)
                                                                dcsDataTable
                                                                        .setWidth((dcsCols.d.results.length * 100)
                                                                                + "px");
                                                              else
                                                                dcsDataTable
                                                                        .setWidth((7 * 100)
                                                                                + "px");

                                                              dcsDataTable
                                                                      .bindAggregation(
                                                                              "columns",
                                                                              "/dcsCols/d/results",
                                                                              function(
                                                                                      sId,
                                                                                      oContext) {
                                                                                var textTF = new sap.ui.commons.TextField();
                                                                                textTF
                                                                                        .setEditable(false);
                                                                                return new sap.ui.table.Column(
                                                                                        sId,
                                                                                        {
                                                                                          label: "{ModifiedAttributeName}",
                                                                                          template: textTF
                                                                                                  .bindValue(oContext
                                                                                                          .getProperty("AttributeName")),

                                                                                        });
                                                                              });
                                                              dcsDataTable
                                                                      .bindRows("/dcsRows/d/results");

                                                            }, "json");
                                          } else {
                                            console.log("Data not found!!!");
                                          }
                                        }, "json");

                      }

                    }

                    var addDCSButton = new sap.ui.commons.Button(
                            {
                              text: "Add",
                              press: function() {
                                dcsItemLayout.removeAllRows();
                                if (runtimeDCS != null) {
                                  for (var index = 0; index < runtimeDCS.length; index++) {

                                    if (runtimeDCS[index].AttributeName != null
                                            && runtimeDCS[index].AttributeName != ""
                                            && runtimeDCS[index].AttributeName != "SerialNumber") {
                                      var label = new sap.ui.commons.Label()
                                              .setText(runtimeDCS[index].ModifiedAttributeName);
                                      var textTF = sap.ui.getCore().byId(
                                              runtimeDCS[index].AttributeName);

                                      if (textTF == "undefined"
                                        || textTF == null)
                                  {
                                  if (runtimeDCS[index].AttributeType == "LocalDate") {
                                    textTF = new sap.ui.commons.DatePicker(
                                            runtimeDCS[index].AttributeName,
                                            {
                                              width: "10em",
                                              value: {
                                                path: "/dateValue",
                                                type: new sap.ui.model.type.Date(
                                                        {pattern: "yyyy-MM-dd"})}});

                                  } else {
                                    textTF = new sap.ui.commons.TextField(
                                            runtimeDCS[index].AttributeName);

                                  }
                                  }
                                
                                else
                                  {
                                  textTF.destroy();
                                  if (runtimeDCS[index].AttributeType == "LocalDate") {
                                    textTF = new sap.ui.commons.DatePicker(
                                            runtimeDCS[index].AttributeName,
                                            {
                                              width: "10em",
                                              value: {
                                                path: "/dateValue",
                                                type: new sap.ui.model.type.Date(
                                                        {pattern: "yyyy-MM-dd"})}});

                                  } else {
                                    textTF = new sap.ui.commons.TextField(
                                            runtimeDCS[index].AttributeName);

                                  }
                                  }
                                textTF
                                        .setValue(runtimeDCS[index].DefaultValue);
                                dcsItemLayout.createRow(label, textTF);
                                console.log("New row created with ",
                                        runtimeDCS[index].AttributeName);

                                    }

                                  }
                                  var saveDCSDataButton = new sap.ui.commons.Button(
                                          {
                                            text: "Save",
                                            press: function() {
                                              saveDCSResponseTV
                                                      .setText("Saving data inprograss...");
                                              var saveFlag = true;
                                              console.log("runtimeDCS",
                                                      runtimeDCS);
                                              try {
                                                if (runtimeDCS != null) {
                                                  var dcsData = {};
                                                  for (var index = 0; index < runtimeDCS.length; index++) {
                                                    
                                                    console.log("index DCS="+index);
                                                    var cureentDCSObj=runtimeDCS[index];
                                                    var attributeName = cureentDCSObj.AttributeName;
                                                    var attributeType = cureentDCSObj.AttributeType;
                                                    if (attributeName != null
                                                            && attributeName != ""
                                                            && attributeName != "SerialNumber") {

                                                      var textTF = sap.ui
                                                              .getCore()
                                                              .byId(
                                                                      attributeName);
                                                      var ItemValue = textTF
                                                              .getValue();
                                                      if (ItemValue != null
                                                              && ItemValue != "") {
                                                        switch (attributeType) {
                                                        case "String":
                                                          if (ItemValue.length <= cureentDCSObj.Length) {
                                                            dcsData[attributeName] = ItemValue;
                                                          } else {
                                                            textTF
                                                                    .setValueState(sap.ui.core.ValueState.Error);
                                                            saveDCSResponseTV
                                                                    .setText(cureentDCSObj.Length
                                                                            + " characters only allowed for "
                                                                            + attributeName);
                                                            saveFlag = false;
                                                          }
                                                          break;
                                                        case "Integer":
                                                          var currentValue = parseInt(ItemValue);
                                                          var lowVal=cureentDCSObj.LowerLimit;
                                                          var upVal=cureentDCSObj.UpperLimit;
                                                         
                                                          dcsData[attributeName] = parseInt(ItemValue);

                                                          if (currentValue >= lowVal
                                                                  && currentValue <= upVal) {
                                                            textTF
                                                                    .setValueState(sap.ui.core.ValueState.OK);

                                                          } else {
                                                            checkAndCreateNCRLog(dcsName,attributeName,currentValue,lowVal,upVal);
                                                            
                                                          }
                                                          break;
                                                        case "Boolean":
                                                          dcsData[attributeName] = stringToBoolean(ItemValue);
                                                          break;

                                                        case "DecimalFloat":

                                                          var currentValue = parseFloat(ItemValue);
                                                          var lowVal=cureentDCSObj.LowerLimit;
                                                          var upVal=cureentDCSObj.UpperLimit;
                                                         
                                                          dcsData[attributeName] = parseInt(ItemValue);

                                                          if (currentValue >= cureentDCSObj.LowerLimit
                                                                  && currentValue <= cureentDCSObj.UpperLimit) {
                                                            textTF
                                                                    .setValueState(sap.ui.core.ValueState.OK);
                                                           

                                                          } else {
                                                            checkAndCreateNCRLog(dcsName,attributeName,currentValue,lowVal,upVal);
                                                          }
                                                          break;
                                                        case "LocalDate":

                                                          dcsData[attributeName] = new Date(
                                                                  ItemValue);
                                                          break;

                                                        default:
                                                          console
                                                                  .log("Problem in the dataType= "
                                                                          + attributeType
                                                                          + " and its name = "
                                                                          + attributeName);

                                                        }
                                                      }
                                                    }

                                                  }
                                                  if (saveFlag) {

                                                    $
                                                            .get(
                                                                    capaService
                                                                            + "/getSN_"
                                                                            + dcsName
                                                                            + "_View",
                                                                    function(
                                                                            maxSN) {
                                                                      console
                                                                              .log(
                                                                                      "maxSN",
                                                                                      maxSN);
                                                                      if (maxSN.d.results != null
                                                                              && maxSN.d.results.length > 0)
                                                                        dcsData["SerialNumber"] = maxSN.d.results[0].LastSN + 1;
                                                                      else
                                                                        dcsData["SerialNumber"] = 1;

                                                                      console
                                                                              .log(
                                                                                      "dcsData",
                                                                                      dcsData);
                                                                      capaModel
                                                                              .create(
                                                                                      dcsName,
                                                                                      dcsData,
                                                                                      null,

                                                                                      // Dispay
                                                                                      // the
                                                                                      // response
                                                                                      // for
                                                                                      // the
                                                                                      // action
                                                                                      function(
                                                                                              data,
                                                                                              response) {
                                                                                        if (typeof data === "undefined") {
                                                                                          // alert("Soming
                                                                                          // went
                                                                                          // wrong..."
                                                                                          // +
                                                                                          // d);
                                                                                          saveDCSResponseTV
                                                                                                  .setText("Data insert Failed."
                                                                                                          + response);
                                                                                        } else {

                                                                                          console
                                                                                                  .log('Data inserted='
                                                                                                          + dcsData.SerialNumber);
                                                                                          saveDCSResponseTV
                                                                                                  .setText('Data inserted='
                                                                                                          + dcsData.SerialNumber);
                                                                                          initializeGrid();
                                                                                          var unitKeyData = {};
                                                                                          unitKeyData.serialNumberParam = parseInt(dcsData.SerialNumber);
                                                                                          unitKeyData.unitDCSKeyParam = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
                                                                                          console
                                                                                                  .log(
                                                                                                          "data",
                                                                                                          unitKeyData);
                                                                                          capaModel
                                                                                                  .create(
                                                                                                          "/associateUK"
                                                                                                                  + dcsName,
                                                                                                          unitKeyData,
                                                                                                          null,

                                                                                                          function(
                                                                                                                  data,
                                                                                                                  response) {
                                                                                                            if (typeof data === "undefined") {
                                                                                                              // alert("Soming
                                                                                                              // went
                                                                                                              // wrong..."
                                                                                                              // +
                                                                                                              // d);
                                                                                                              serverResponseTV
                                                                                                                      .setText("Data insert Failed."
                                                                                                                              + response);
                                                                                                            } else {

                                                                                                              console
                                                                                                                      .log(
                                                                                                                              data,
                                                                                                                              response);
                                                                                                              serverResponseTV
                                                                                                                      .setText(data);

                                                                                                            }
                                                                                                          },
                                                                                                          function(
                                                                                                                  response) {
                                                                                                            // alert("Export
                                                                                                            // Failed."+response);
                                                                                                            serverResponseTV
                                                                                                                    .setText("Data insert Failed."
                                                                                                                            + response);
                                                                                                          });

                                                                                        }
                                                                                      },
                                                                                      function(
                                                                                              response) {
                                                                                        // alert("Export
                                                                                        // Failed."+response);
                                                                                        saveDCSResponseTV
                                                                                                .setText("Data insert Failed."
                                                                                                        + response);
                                                                                      });
                                                                    }, "json");

                                                  }
                                                }
                                              } catch (exception) {
                                                saveDCSResponseTV
                                                        .setText("Error:"
                                                                + exception.message);
                                              }

                                            }

                                          });
                                  dcsItemLayout.createRow(saveDCSDataButton);
                                  var dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                  dcsMLC.setColSpan(3);
                                  dcsMLC.addContent(saveDCSResponseTV);
                                  dcsItemLayout.createRow(dcsMLC);

                                }
                                dcsDialog.open();
                              }

                            });

                    var dcsDialog = new sap.ui.commons.Dialog();
                    dcsDialog.setKeepInWindow(true);
                    dcsDialog.setTitle("Insert DCS Items");
                    dcsDialog.setWidth("500px");
                    dcsDialog.setHeight("350px");
                    function closeDialog(oControlEvent) {

                      oControlEvent.getSource().getParent().close();
                    }
                    dcsDialog.setAutoClose(false);

                    dcsDialog.addButton(buttonClose);

                    dcsDialog.setDefaultButton(buttonClose);

                    var saveDCSResponseTV = new sap.ui.commons.TextView();
                    var dcsItemLayout = new sap.ui.commons.layout.MatrixLayout(
                            {width: '400px', columns: 3,
                              widths: ['200px', '160px', '40px']

                            });

                    dcsDialog.addContent(dcsItemLayout);
                    dcsDialog.addContent(saveDCSResponseTV);

                    var removeDCSButton = new sap.ui.commons.Button({
                      text: "Remove",
                      press: function() {

                        var data = {};
                        data.serialNumberParam = parseInt(serialNumberValue);
                        console.log("data", data);
                        capaModel.create("/delete" + dcsName, data, null,

                        function(data, response) {
                          if (typeof data === "undefined") {
                            // alert("Soming
                            // went
                            // wrong..." + d);
                            serverResponseTV.setText("Data insert Failed."
                                    + response);
                          } else {

                            console.log(data, response);
                            serverResponseTV.setText(data);
                            initializeGrid();
                          }
                        }, function(response) {
                          // alert("Export
                          // Failed."+response);
                          serverResponseTV.setText("Data insert Failed."
                                  + response);
                        });

                        initializeGrid();

                      }

                    });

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
                    dcsDataTable.attachRowSelect(function(event) {
                      var selectedRowIndex = event.getParameter("rowContext");
                      serialNumberValue = dcsModel.getProperty("SerialNumber",
                              selectedRowIndex);
                      console.log('Serial Number value-' + serialNumberValue);

                    });

                    var dcsLayout = new sap.ui.commons.layout.MatrixLayout({
                      width: '1060px',
                      columns: 10,
                      widths: ['100px', '180px', '100px', '100px', '100px',
                          '100px', '100px', '100px', '40px', '40px']

                    });
                    var dcsComboBoxLabel = new sap.ui.commons.Label(
                            {text: "Select DCS Name"});
                    var dcsComboBox = new sap.ui.commons.ComboBox();
                    dcsComboBox.setPlaceholder("Select DCS");
                    dcsComboBox.attachChange(function() {
                      dcsName = dcsComboBox.getValue();
                      initializeGrid();
                    });

                    dcsLayout.createRow(dcsComboBoxLabel, dcsComboBox);

                    dcsLayout.createRow(addDCSButton, removeDCSButton);
                    var dcsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                    dcsCellMLC.setColSpan(9);
                    dcsCellMLC.addContent(dcsDataTable);
                    dcsLayout.createRow(dcsCellMLC);

                    iDCSTab.setTitle(new sap.ui.core.Title(
                            {text: "Data Collection Set"/* ,icon:"images/address.gif" */
                            }));
                    iDCSTab.setEnabled(false);
                    startUnit.setEnabled(false);
                    completeUnit.setEnabled(false);
                    scrapUnit.setEnabled(false);
                    quarantineUnit.setEnabled(false);
                    releaseUnit.setEnabled(false);
                    shipUnit.setEnabled(false);
                    holdUnit.setEnabled(false);
                    commentUnit.setEnabled(false);
                    cmtValueText.setEnabled(false);

                    iDCSTab.addContent(dcsLayout);
                    shopFloorTabStrip.addTab(iDCSTab);

                    var controlsList = [unitNameLabel, oSearch];

                    $
                            .get(
                                    capaService
                                            + "/getAttributeValues(configNameParam='"
                                            + configNameGlobal
                                            + "',entityNameParam='"
                                            + SHOPFLOOR_OPERATION_NAME + "')",
                                    function(data) {
                                      var results = data.d.results;
                                      if (results != null && results.length > 0) {
                                        for (var index = 0; index < results.length; index++) {
                                          switch (results[index].AttributeType) {
                                          case 'Button':
                                            console
                                                    .log(
                                                            "Inside Buttons",
                                                            results[index].AttributeValues);
                                            var configButtonsString = results[index].AttributeValues;
                                            var buttonsArray = configButtonsString
                                                    .split(";");
                                            for (var indexInner = 0; indexInner < buttonsArray.length; indexInner++) {
                                              switch (buttonsArray[indexInner]) {

                                              case "Start":
                                                controlsList[controlsList.length] = startUnit;
                                                break;
                                              case "Complete":
                                                controlsList[controlsList.length] = completeUnit;
                                                break;
                                              case "Quarantine":
                                                controlsList[controlsList.length] = quarantineUnit;
                                                break;
                                              case "Scrap":
                                                controlsList[controlsList.length] = scrapUnit;
                                                break;
                                              case "Ship":
                                                controlsList[controlsList.length] = shipUnit;
                                                break;
                                              case "Hold":
                                                controlsList[controlsList.length] = holdUnit;
                                                break;
                                              case "Release":
                                                controlsList[controlsList.length] = releaseUnit;
                                                break;
                                              default:
                                                console
                                                        .log(
                                                                "Inside Buttons2",
                                                                buttonsArray[indexInner]);
                                              }
                                              console.log("Inside Buttons1",
                                                      buttonsArray);
                                            }

                                            break;
                                          case 'ESignature':
                                            console
                                                    .log(
                                                            "Inside ESignature",
                                                            results[index].AttributeValues);

                                            if (ACTIVE_CONFIGURATION_OBJ != null
                                                    && ACTIVE_CONFIGURATION_OBJ.ESignature) {
                                              var tempString = results[index].AttributeValues;
                                              var eSignatureItems = tempString
                                                      .split(";");
                                              for (var indexInner = 0; indexInner < eSignatureItems.length; indexInner++) {
                                                switch (eSignatureItems[indexInner]) {

                                                case "Start":
                                                  eSignStartFlag = true;
                                                  break;
                                                case "Complete":
                                                  eSignCompleteFlag = true;
                                                  break;
                                                case "Quarantine":
                                                  eSignQuarantineFlag = true;
                                                  break;
                                                case "Scrap":
                                                  eSignScrapFlag = true;
                                                  break;
                                                case "Ship":
                                                  eSignShipFlag = true;
                                                  break;
                                                case "Hold":
                                                  eSignHoldFlag = true;
                                                  break;
                                                case "Release":
                                                  eSignReleaseFlag = true;
                                                  break;
                                                default:
                                                  console
                                                          .log(
                                                                  "Inside Buttons2",
                                                                  eSignatureItems[indexInner]);
                                                }
                                                console.log("Inside Buttons1",
                                                        eSignatureItems);
                                              }
                                            }
                                            break;
                                          case 'DataCollectionSet':
                                            var configDCSString = results[index].AttributeValues;
                                            var configDCSStringArray = configDCSString
                                                    .split(";");
                                            for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
                                              if (configDCSStringArray[indexDCS] != "")
                                                dcsComboBox
                                                        .addItem(new sap.ui.core.ListItem(
                                                                {text: configDCSStringArray[indexDCS]}));
                                            }
                                            dcsComboBox.setSelectedItemId(1);
                                        	try
											{
                                        		 dcsComboBox.fireChange();
											}catch(exception)
											{
												console.log("Ignore this Message="+exception.message);
											}
												
                                           
                                            break;
                                          case 'UnitStatus':
                                            var configUnitStatusStringGlobal = results[index].AttributeValues;
                                            break;
                                          case 'Consumption':
                                            var configConsumptionString = results[index].AttributeValues;
                                            if (configConsumptionString == "true") {
                                              var consumptionLayout = new sap.ui.commons.layout.MatrixLayout(
                                                      "consumptionLayout", {
                                                        layoutFixed: true,
                                                        width: '1060px',
                                                        columns: 10,
                                                        widths: ['100px',
                                                            '180px', '100px',
                                                            '100px', '100px',
                                                            '100px', '100px',
                                                            '100px', '40px',
                                                            '40px']});

                                              var consumptionTab = new sap.ui.commons.Tab(
                                                      "Consumption");
                                              consumptionTab
                                                      .setTitle(new sap.ui.core.Title(
                                                              "ConsumptionTitle",
                                                              {text: "Consumption"}));
                                              consumptionTab
                                                      .addContent(consumptionLayout);
                                              shopFloorTabStrip
                                                      .addTab(consumptionTab);
                                            }
                                            break;
                                          default:
                                            console
                                                    .log(results[index].AttributeType
                                                            + "="
                                                            + results[index].AttributeValues);

                                          }
                                        }
                                      }
                                      console
                                              .log("Before layout",
                                                      controlsList);

                                      var changeMyContext = new sap.ui.commons.Button(
                                              {
                                                text: "Change My Conetxt",
                                                press: function() {

                                                  var contextPage = sap.ui
                                                          .view({

                                                            viewName: "com.atachi.base.js.context.context",
                                                            type: sap.ui.core.mvc.ViewType.JS});
                                                  CONTEXT_TAB = new sap.ui.commons.Tab();
                                                  CONTEXT_TAB
                                                          .setTitle(new sap.ui.core.Title(
                                                                  {text: "CONTEXT"/* ,icon:"images/address.gif" */
                                                                  }));

                                                  CONTEXT_TAB
                                                          .addContent(contextPage);

                                                  iTabStrip.addTab(CONTEXT_TAB);
                                                  iTabStrip
                                                          .removeTab(operationsTab);
                                                }});

                                      layoutUnit.createRow(controlsList[0],
                                              controlsList[1], controlsList[2],
                                              controlsList[3], controlsList[4],
                                              controlsList[5], controlsList[6],
                                              controlsList[7], controlsList[8],
                                              controlsList[9]);
                                      console.log("After layout", controlsList);
                                      var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                      unitStatusCellMLC.setColSpan(10);
                                      unitStatusCellMLC
                                              .addContent(unitDataTable);
                                      layoutUnit.createRow(unitStatusCellMLC);

                                      layoutUnit.createRow(refreshButton,
                                              commentUnit);

                                      var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                      serverResponseMLC.setColSpan(10);
                                      serverResponseMLC
                                              .addContent(serverResponseTV);
                                      layoutUnit.createRow(serverResponseMLC);

                                      var tabCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                      tabCellMLC.setColSpan(10);
                                      tabCellMLC.addContent(shopFloorTabStrip);
                                      layoutUnit.createRow(tabCellMLC);

                                      oController.intializeActions();
                                    }, "json");

                    return layoutUnit;
                  }

                });

