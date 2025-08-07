sap.ui.jsview("com.atachi.base.designer.abbreviation.abbreviation_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.abbreviation.abbreviation_modification";
    },
    createContent: function(oController) {
        var abbreviationNameCombo = null;
        var abbreviationNameComboLebel = null;
        var abbreviationDescLabel = null;
        var abbreviationDescTF = null;
        var createAbbreviationButton = null;
        var deleteAbbreviationButton = null;
        abbreviationNameFlag = true;
        abbreviationDescTFFlag = true;
        createAbbreviationComponents();
        setLayouts();
        if (objectKeyGlobal != 'Abbreviation') {
            abbreviationNameValue = objectKeyGlobal;
            abbreviationNameCombo.setValue(abbreviationNameValue);
            try {
                abbreviationNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                AbbreviationName: objectKeyGlobal
            };
        }
        // this function is use to create Abbreviation components 
        function createAbbreviationComponents() {
            abbreviationNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    abbreviationNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Abbreviation Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Abbreviation Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.length > ValidationLimits.ATA_128_OPR_OPR_NAME_MAX_LENGTH) mbox("ERROR", "Abbreviation Name", ValidationMessages.ATA_0129_OPR_NAME_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Abbreviation Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                    	ServerResponse.setText("");
                        this.setValueState(sap.ui.core.ValueState.Success);
                        abbreviationNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            abbreviationNameCombo.setPlaceholder("Enter Abbreviation Name");
            abbreviationNameCombo.setEditable(true);
            abbreviationNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctAbbreviation>AbbreviationName}"
            });
            // this variable is use to create Label for  Abbreviation Name.
            abbreviationNameComboLebel = new sap.ui.commons.Label({
                text: "Abbreviation Name:",
                required: true,
                labelFor: "abbreviationNameCombo"
            });
            // this variable is use to create Label for  Abbreviation Description.
            abbreviationDescLabel = new sap.ui.commons.Label({
                text: "Abbreviation Desc:",
                labelFor: "abbreviationDescTF"
            });
            // this variable is use to create text field for  Abbreviation Description.
            abbreviationDescTF = new sap.ui.commons.TextField({
                change: function() {
                    abbreviationDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_129_OPR_OPR_DESC_MAX_LENGTH) mbox("ERROR", "Abbreviation Description", ValidationMessages.ATA_0041_OPR_DESC_LEVEL_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Equipment Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        abbreviationDescTFFlag = true;
                    }
                }
            });
            abbreviationDescTF.setPlaceholder("Enter Abbreviation Description");
            abbreviationDescTF.setTooltip("This field must be Alpha Numeric");
            // Create Abbreviation / modify Abbreviation button.
            createAbbreviationButton = new sap.ui.commons.Button({
                text: "Add / Modify Abbreviation",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createAbbreviation
            });
            // Delete Abbreviation button.
            deleteAbbreviationButton = new sap.ui.commons.Button({
                text: "Remove Abbreviation",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteAbbreviation
            });
            // this function is use to load data into Abbreviation name combo box.
            abbreviationNameCombo.attachChange(function() {
                selectedAbbreviationName = abbreviationNameCombo.getValue();
                console.log("selectedCombo-" + selectedAbbreviationName);
                singleAbbreviationModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Abbreviation";
                oAttributeMapData.Condition = [{
                    ColumnName: "AbbreviationName",
                    Value: selectedAbbreviationName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(oAttributeMapData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        if (data != "") {
                            singleAbbreviationModel.setData({
                                abbreviationValues: data[0]
                            });
                            console.log('singleAbbreviationModel-' + singleAbbreviationModel.getJSON());
                            sap.ui.getCore().setModel(singleAbbreviationModel, "singleAbbreviationModel");
                            abbreviationDescTF.bindValue("singleAbbreviationModel>/abbreviationValues/AbbreviationDescription");
                        } else {
                            abbreviationDescTF.setValue("");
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
        // this function is use to verify input field 
        function verifyInputField() {
            if (!abbreviationNameFlag || abbreviationNameCombo.getValue() == '') {
                abbreviationNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Abbreviation Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!abbreviationDescTFFlag) {
                abbreviationDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create or modify abbreviation 
        function createAbbreviation() {
            var createJSONData = {};
            var data = {};
            var abbreviationName = abbreviationNameCombo.getValue().trim();
            objectKeyGlobal = abbreviationName;
            if (verifyInputField()) {
                data.AbbreviationName = abbreviationName;
                data.AbbreviationDescription = abbreviationDescTF.getValue();
                createJSONData.EntityName = "Abbreviation";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    AbbreviationName: abbreviationName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(createJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshAbbreviation();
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
        // this function is use to delete Abbreviation
        function deleteAbbreviation() {
            var deleteJSONData = {};
            var abbreviationName = abbreviationNameCombo.getValue();
            objectKeyGlobal = abbreviationName;
            deleteJSONData.EntityName = "Abbreviation";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                AbbreviationName: abbreviationName
            };
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(deleteJSONData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    refreshAbbreviation();
                    abbreviationNameCombo.setValue("");
                    abbreviationDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //this function is use to refresh Abbreviation
        function refreshAbbreviation() {
            var viewData = {};
            viewData.EntityName = "Abbreviation";
            viewData.Projection = {
                AbbreviationName: true
            };
            viewData.OrderBy = [{
                ColumnName: "AbbreviationName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(response) {
                    console.log("Result==>", response);
                    var abbreviationModel = new sap.ui.model.json.JSONModel();
                    abbreviationModel.setData({
                        abbreviationRows: response
                    });
                    sap.ui.getCore().setModel(abbreviationModel, "abbreviationModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of abbreviation ui
        function setLayouts() {
            abbreviationModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '150px', '150px', '50px']
            });
            abbreviationModificationLayout.createRow(abbreviationNameComboLebel, abbreviationNameCombo);
            abbreviationModificationLayout.createRow(abbreviationDescLabel, abbreviationDescTF);
            abbreviationModificationLayout.createRow(createAbbreviationButton, deleteAbbreviationButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            abbreviationModificationLayout.createRow(serverResponseMLC);
        }
        return abbreviationModificationLayout;
    }
});