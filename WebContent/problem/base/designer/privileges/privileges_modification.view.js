sap.ui.jsview("problem.base.designer.privileges.privileges_modification", {
    getControllerName: function() {
        return "problem.base.designer.privileges.privileges_modification";
    },
    createContent: function(oController) {
        var privilegesNameCombo = null;
        var privilegesNameComboLebel = null;
        var privilegesDescLabel = null;
        var privilegesDescTF = null;
        var createPrivilegesButton = null;
        var deletePrivilegesButton = null;
        privilegesNameFlag = true;
        privilegesDescTFFlag = true;
        createPrivilegesComponents();
        setLayouts();
        if (objectKeyGlobal != 'Privileges') {
            privilegesNameValue = objectKeyGlobal;
            privilegesNameCombo.setValue(privilegesNameValue);
            try {
                privilegesNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                PrivilegesName: objectKeyGlobal
            };
        }
        // this function use to create privileges components.
        function createPrivilegesComponents() {
                privilegesNameCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        privilegesNameFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", "Privileges Name", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Privileges Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Privileges Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Privileges Name", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            privilegesNameFlag = true;
                        }
                        AttributeSetView = sap.ui.view({
                            viewName: "problem.base.designer.home.attribute_set_modification",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        AttributeSetPanel.removeAllContent();
                        AttributeSetPanel.addContent(AttributeSetView);
                    }
                });
                privilegesNameCombo.setPlaceholder("Enter Privileges Name");
                privilegesNameCombo.setTooltip("This field should be Alphabet");
                privilegesNameCombo.setEditable(true);
                privilegesNameComboTemplate = new sap.ui.core.ListItem({
                    text: "{distinctPrivileges>PrivilegesName}"
                });
                // this variable is use to create label for Privileges Name.
                privilegesNameComboLebel = new sap.ui.commons.Label({
                    text: "Privileges Name:",
                    required: true,
                    labelFor: "privilegesNameCombo"
                });
                // this variable is use to create label for Privileges Description.
                privilegesDescLabel = new sap.ui.commons.Label({
                    text: "Privileges Desc:",
                    labelFor: "privilegesDescTF"
                });
                // this variable is use to create privileges Description text field.
                privilegesDescTF = new sap.ui.commons.TextField({
                    change: function() {
                        privilegesDescTFFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Privileges Description", ValidationMessages.ATA_0083_PRIVLEGEDESC_LENGTH_MAX_ERROR);
                        /*else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
					    	   mbox("ERROR","Privileges Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);*/
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Privileges Description", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            privilegesDescTFFlag = true;
                        }
                    }
                });
                privilegesDescTF.setPlaceholder("Enter Privileges Description");
                privilegesDescTF.setTooltip("This field must be Alpha Numeric");
                // Create or modify Privileges button
                createPrivilegesButton = new sap.ui.commons.Button({
                    text: "Add / Modify Privileges",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: createPrivileges
                });
                // Delete Privileges button
                deletePrivilegesButton = new sap.ui.commons.Button({
                    text: "Remove Privileges",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: deletePrivileges
                });
                // this function is use to create privileges name Components.
                privilegesNameCombo.attachChange(function() {
                    selectedPrivilegesName = privilegesNameCombo.getValue();
                    console.log("selectedCombo-" + selectedPrivilegesName);
                    singlePrivilegesModel = new sap.ui.model.json.JSONModel();
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "Privileges";
                    oAttributeMapData.Condition = [{
                        ColumnName: "PrivilegesName",
                        Value: selectedPrivilegesName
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
                            if (data != "") {
                                singlePrivilegesModel.setData({
                                    privilegesValues: data[0]
                                });
                                console.log('singlePrivilegesModel-' + singlePrivilegesModel.getJSON());
                                sap.ui.getCore().setModel(singlePrivilegesModel, "singlePrivilegesModel");
                                privilegesDescTF.bindValue("singlePrivilegesModel>/privilegesValues/PrivilegesDescription");
                            } else {
                                privilegesDescTF.setValue("");
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                });
                ServerResponse = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H5
                });
            }
            // this function is user to verify input field 
        function verifyInputField() {
                if (!privilegesNameFlag || privilegesNameCombo.getValue() == '') {
                    privilegesNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Privileges Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!privilegesDescTFFlag) {
                    privilegesDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
            // this function is use to create or modify privileges
        function createPrivileges() {
                var createJSONData = {};
                var data = {};
                var privilegesName = privilegesNameCombo.getValue().trim();
                objectKeyGlobal = privilegesName;
                if (verifyInputField()) {
                    data.PrivilegesName = privilegesName;
                    data.PrivilegesDescription = privilegesDescTF.getValue();
                    createJSONData.EntityName = "Privileges";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        PrivilegesName: privilegesName
                    };
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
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
                            ServerResponse.setText(JSON.stringify(response));
                            refreshPrivileges();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
            // this function is use to delete privileges
        function deletePrivileges() {
                var deleteJSONData = {};
                var privilegesName = privilegesNameCombo.getValue();
                objectKeyGlobal = privilegesName;
                deleteJSONData.EntityName = "Privileges";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    PrivilegesName: privilegesName
                };
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshPrivileges();
                        privilegesNameCombo.setValue("");
                        privilegesDescTF.setValue("");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            //this function is use to refresh Privileges
        function refreshPrivileges() {
                var viewData = {};
                viewData.EntityName = "Privileges";
                viewData.Projection = {
                    PrivilegesName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "PrivilegesName",
                    Desc: false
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
                    success: function(response) {
                        console.log("Result==>", response);
                        var privilegesModel = new sap.ui.model.json.JSONModel();
                        privilegesModel.setData({
                            privilegesRows: response
                        });
                        sap.ui.getCore().setModel(privilegesModel, "privilegesModel");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this function is use to set layout of privileges ui.
        function setLayouts() {
            privilegesModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            privilegesModificationLayout.createRow(privilegesNameComboLebel, privilegesNameCombo);
            privilegesModificationLayout.createRow(privilegesDescLabel, privilegesDescTF);
            privilegesModificationLayout.createRow(createPrivilegesButton, deletePrivilegesButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            privilegesModificationLayout.createRow(serverResponseMLC);
        }
        return privilegesModificationLayout;
    }
});