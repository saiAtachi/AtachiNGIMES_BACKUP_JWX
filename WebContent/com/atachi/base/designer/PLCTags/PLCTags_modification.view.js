sap.ui.jsview("com.atachi.base.designer.PLCTags.PLCTags_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.PLCTags.PLCTags_modification";
    },
    createContent: function(oController) {
        console.log('objectKeyGlobal:', objectKeyGlobal);
        createPLCTagsDataComponents();
        setLayouts();
        function createPLCTagsDataComponents() {
                PLCTagNameCombo = new sap.ui.commons.DropdownBox({});
                PLCTagNameComboTemplate = new sap.ui.core.ListItem({
                    text: "{PLCTagNameComboModel>TagName}"
                });
                PLCTagNameLabel = new sap.ui.commons.Label({
                    text: "PLCTag Name:",
                    required: true,
                    labelFor: "PLCTagNameCombo"
                });
                var PLCTagNameComboModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "KepwarePLCData";
                oAttributeMapData.Condition = [{
                    ColumnName: "Status",
                    Value: 'ACTIVE'
                }];

                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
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
                        PLCTagNameComboModel.setData({
                            PLCTagName: data
                        });
                        console.log('cols-' + PLCTagNameComboModel.getJSON());
                        sap.ui.getCore().setModel(PLCTagNameComboModel, "PLCTagNameComboModel");
                        PLCTagNameCombo.bindItems("PLCTagNameComboModel>/PLCTagName", PLCTagNameComboTemplate);
                        // equipmentNameCombo.addItem(new sap.ui.core.ListItem({text:"NA"}));
                        console.log('values binded');
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                // this variable is use to create label for select Description.
                DescriptionLabel = new sap.ui.commons.Label({
                    text: "Description:",
                    required: true,
                    labelFor: "DescriptionTextField"
                });
                // this variable is use to create Recommended SamplingSize Text Field.
                DescriptionTextField = new sap.ui.commons.TextField();
                DescriptionTextField.setPlaceholder("Enter the LowerLimit");
                DescriptionTextField.setTooltip("This field must be Numeric");
                // this variable is use to create label for select LowerLimit.
                LowerLimitLabel = new sap.ui.commons.Label({
                    text: "LowerLimit:",
                    required: true,
                    labelFor: "LowerLimitTextField"
                });
                // this variable is use to create Recommended SamplingSize Text Field.
                LowerLimitTextField = new sap.ui.commons.TextField({
                    change: function() {
                        samplingplanSizeFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.trim() == "") mbox("ERROR", "Recommended Lower Limit Field", ValidationMessages.ATA_0016_EMPTY);
                        else if (!currentValue.match(ValidationRegex.ATA_205_FLOAT)) {
                            mbox("ERROR", "Recommended Lower Limit Field", ValidationMessages.ATA_0024_FLOAT);
                            this.setValue("");
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            samplingplanSizeFlag = true;
                        }
                    }
                });
                LowerLimitTextField.setPlaceholder("Enter the LowerLimit");
                LowerLimitTextField.setTooltip("This field must be Numeric");
                // this variable is use to create label for select UpperLimit.
                UpperLimitLabel = new sap.ui.commons.Label({
                    text: "UpperLimit:",
                    required: true,
                    labelFor: "UpperLimitTextField"
                });
                // this variable is use to create Recommended SamplingSize Text Field.
                UpperLimitTextField = new sap.ui.commons.TextField({
                    change: function() {
                        samplingplanSizeFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.trim() == "") mbox("ERROR", "Recommended UpperLimit", ValidationMessages.ATA_0016_EMPTY);
                        else if (!currentValue.match(ValidationRegex.ATA_205_FLOAT)) {
                            mbox("ERROR", "Recommended UpperLimit", ValidationMessages.ATA_0024_FLOAT);
                            this.setValue("");
                        } else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            samplingplanSizeFlag = true;
                        }
                    }
                });
                UpperLimitTextField.setPlaceholder("Enter the UpperLimit");
                UpperLimitTextField.setTooltip("This field must be Numeric");
                // this variable is use to create label for RuleLabel.
                RuleLabel = new sap.ui.commons.Label({
                    text: "Rule:",
                    required: true,
                    labelFor: "RuleCombo"
                });
                // this variable is use to create Rule select dropdownbox.
                RuleCombo = new sap.ui.commons.DropdownBox({
                    maxPopupItems: 8
                });
                RuleCombo.setPlaceholder("PLC Tags Rule");
                var PLCRuleTemplate = new sap.ui.core.ListItem({
                    text: "{RuleComboModel>RuleName}"
                });
                var RuleComboModel = new sap.ui.model.json.JSONModel();
                //this view is use to load the ReasonCode data.	
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Rule";
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                //oAttributeMapData.Condition = [];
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
                        RuleComboModel.setData({
                            RuleNameList: data
                        });
                        console.log('cols-' + RuleComboModel.getJSON());
                        sap.ui.getCore().setModel(RuleComboModel, "RuleComboModel");
                        RuleCombo.bindItems("RuleComboModel>/RuleNameList", PLCRuleTemplate);
                        // samplingDCSCombo.addItem(new sap.ui.core.ListItem({text:"NA"}));
                        console.log('values binded');
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                // this variable is use to create label for Persit Label field .
                Persit = new sap.ui.commons.Label({
                    text: "Persit:",
                    required: true,
                    labelFor: "PersitCombo"
                });
                // this variable is use to create Persit select dropdownbox.
                PersitCombo = new sap.ui.commons.DropdownBox({});
                PersitCombo.addItem(new sap.ui.core.ListItem({
                    text: "TRUE"
                }));
                PersitCombo.addItem(new sap.ui.core.ListItem({
                    text: "FALSE"
                }));
                // Create or modify SamplingPlan button
                savePLCTagNameButton = new sap.ui.commons.Button({
                    text: "Add/Modify PLCTags",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: saveupdatePLCTagsField
                });
                ServerResponse = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H5
                });
            }
            // Save/Update PLC Tags Data
        function saveupdatePLCTagsField() {
                if (LowerLimitTextField.getValue() != "" && UpperLimitTextField.getValue() != "") {
                    var PLCTagFieldData = {};
                    PLCTagFieldData.PLCTagName = PLCTagNameCombo.getValue();
                    PLCTagFieldData.Description = DescriptionTextField.getValue();
                    PLCTagFieldData.lowerLimit = LowerLimitTextField.getValue();
                    PLCTagFieldData.UpperLimit = UpperLimitTextField.getValue();
                    PLCTagFieldData.Rule = RuleCombo.getValue();
                    PLCTagFieldData.Persit = PersitCombo.getValue();
                    PLCTagFieldData.schemaName = schemaPackName;
                    PLCTagFieldData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/AddorUpdateKepwarePLCTagFieldData.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(PLCTagFieldData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            ServerResponse.setText("Object Saved Successfully");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else mbox("ERROR", "Recommended", "Enter the required details");
            }
            // this function is use to set layout of samplingplan ui.
        function setLayouts() {
            PLCTagNameModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            PLCTagNameModificationLayout.createRow(PLCTagNameLabel, PLCTagNameCombo);
            PLCTagNameModificationLayout.createRow(DescriptionLabel, DescriptionTextField);
            PLCTagNameModificationLayout.createRow(LowerLimitLabel, LowerLimitTextField);
            PLCTagNameModificationLayout.createRow(UpperLimitLabel, UpperLimitTextField);
            PLCTagNameModificationLayout.createRow(RuleLabel, RuleCombo);
            PLCTagNameModificationLayout.createRow(Persit, PersitCombo);
            PLCTagNameModificationLayout.createRow(savePLCTagNameButton, '');
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            PLCTagNameModificationLayout.createRow(serverResponseMLC);
        }
        return PLCTagNameModificationLayout;
    }
});