sap.ui.jsview("com.atachi.base.designer.configuration.configuration_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.configuration.configuration_modification";
    },
    createContent: function(oController) {
        var configurationNameCombo       = null;
        var configurationNameComboLebel  = null;
        var configurationDescLabel       = null;
        var configurationDescTF          = null;
        var createConfigurationButton    = null;
        var deleteConfigurationButton    = null;
        var configurationStatusLable     = null;
        var configurationStatusCB        = null;
        var enforceCertificationLable    = null;
        var enforceCertificationCB       = null;
        var eSignatureLable              = null;
        var eSignatureCB 				 = null;
        var serAllowedLable				 = null;
        var serAllowedCB 				 = null;
        var amtsLable					 = null;
        var amtsCB				   		 = null;
        var NCRLable 					 = null;
        var NCRCB						 = null;
        var prefixLabel					 = null;
        var prefixDropBox				 = null;
        var industryLabel				 = null;
        var industryDropBox				 = null;
        var serQuantityLabel			 = null;
        var serQuantityTF				 = null;
        var mtsoLabel					 = null;
        var mtsoDropBox					 = null;
        var timeZoneLabel				 = null;
        var timeZoneDropBox				 = null;
        configurationNameFlag			 = true;
        configurationDescTFFlag			 = true;
        serQuantityTFFlag				 = true;
        createConfigurationComponents();
        setLayouts();
        if (objectKeyGlobal != 'Configuration') {
            configurationNameValue = objectKeyGlobal;
            configurationNameCombo.setValue(configurationNameValue);
            try {
                configurationNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                ConfigurationName: configurationNameValue
            };
        }
      
        function createConfigurationComponents() {
            configurationNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    configurationNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Configuration Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Configuration Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Configuration Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Configuration Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        configurationNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            configurationNameCombo.setPlaceholder("Enter Configuration Name");
            configurationNameCombo.setTooltip("This field should be Alphabet");
            configurationNameCombo.setEditable(true);
            configurationNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctConfiguration>ConfigurationName}"
            });
            configurationNameComboLebel = new sap.ui.commons.Label({
                text: "Configuration Name:",
                required: true,
                labelFor: "configurationNameCombo"
            });
            configurationDescLabel = new sap.ui.commons.Label({
                text: "Configuration Desc:",
                labelFor: "configurationDescTF"
            });
            serQuantityLabel = new sap.ui.commons.Label({
                text: "Serialization Lot Quantity:",
                labelFor: "serQuantityTF"
            });
           
            configurationDescTF = new sap.ui.commons.TextField({
                change: function() {
                    configurationDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Configuration Description", ValidationMessages.ATA_0079_CONFIGDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Configuration Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        configurationDescTFFlag = true;
                    }
                }
            });
           
            serQuantityTF = new sap.ui.commons.TextField({
                change: function() {
                    serQuantityTFFlag = false;
                    var currentValue = this.getValue().trim();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == "") mbox("ERROR", "Serialization Lot Quantity", "	This field should not be zero or empty !");
                    else if (currentValue.length > ValidationLimits.ATA_162_SERIALIZATION_LOT_QUANTITY_LENGTH) mbox("ERROR", "Serialization Lot Quantity", ValidationMessages.ATA_0076_SERIALIZATION_LOT_QUANTITY_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox("ERROR", "Serialization Lot Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        serQuantityTFFlag = true;
                    }
                }
            });
            serQuantityTF.setPlaceholder("Enter Serialization Lot Quantity");
            serQuantityTF.setTooltip("This field must be Numeric");
            configurationStatusLable = new sap.ui.commons.Label({
                text: "Configuration Status:",
                labelFor: "configurationStatusCB"
            });
           
            configurationStatusCB = new sap.ui.commons.CheckBox({
                checked: "{distinctConfiguration>ConfigurationStatus}",
                change: function() {
                    if (configurationStatusCB.getChecked()) {
                        configurationStatusCB.setText("Active");
                        configurationStatusCB.setEnabled(false);
                        mbox("OK", "Warning", ValidationMessages.ATA_0060_CONFIG_CB_WARNING);
                    } else {
                        configurationStatusCB.setText("Inactive");
                        configurationStatusCB.setEnabled(true);
                    }
                }
            });
            enforceCertificationLable = new sap.ui.commons.Label({
                text: "Enforce Certification :",
                labelFor: "enforceCertificationCB"
            });
           
            enforceCertificationCB = new sap.ui.commons.CheckBox({
                checked: "{distinctConfiguration>EnforeCertification}",
                change: function() {
                    if (enforceCertificationCB.getChecked()) {
                        enforceCertificationCB.setText("Active");
                    } else {
                        enforceCertificationCB.setText("Inactive");
                    }
                }
            });
            eSignatureLable = new sap.ui.commons.Label({
                text: "E Signature :",
                labelFor: "eSignatureCB"
            });
           
            eSignatureCB = new sap.ui.commons.CheckBox({
                checked: "{distinctConfiguration>ESignature}",
                change: function() {
                    if (eSignatureCB.getChecked()) {
                        eSignatureCB.setText("Active");
                    } else {
                        eSignatureCB.setText("Inactive");
                    }
                }
            });
            serAllowedLable = new sap.ui.commons.Label({
                text: "Serialization Allowed :",
                labelFor: "serAllowedCB"
            });
          
            serAllowedCB = new sap.ui.commons.CheckBox({
                checked: "{distinctConfiguration>SerializationAllowed}",
                change: function() {
                    if (serAllowedCB.getChecked()) {
                        serAllowedCB.setText("True");
                    } else {
                        serAllowedCB.setText("False");
                    }
                }
            });
            amtsLable = new sap.ui.commons.Label({
                text: "Allow Manufactured-to-stock :",
                labelFor: "amtsCB"
            });
           
            amtsCB = new sap.ui.commons.CheckBox({
                checked: "{distinctConfiguration>AllowManufacturedToStock}",
                change: function() {
                    if (amtsCB.getChecked()) {
                        amtsCB.setText("True");
                    } else {
                        amtsCB.setText("False");
                    }
                }
            });
            NCRLable = new sap.ui.commons.Label({
                text: "NCR :",
                labelFor: "NCRCB"
            });
           
            NCRCB = new sap.ui.commons.CheckBox({
                checked: "{distinctConfiguration>NCR}",
                change: function() {
                    if (NCRCB.getChecked()) {
                        NCRCB.setText("Active");
                    } else {
                        NCRCB.setText("Inactive");
                    }
                }
            });
           
            createConfigurationButton = new sap.ui.commons.Button({
                text: "Add / Modify Configuration",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createConfiguration
            });
          
            deleteConfigurationButton = new sap.ui.commons.Button({
                text: "Remove Configuration",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteConfiguration
            });
          
            configurationNameCombo.attachChange(function() {
                selectedConfigurationName = configurationNameCombo.getValue();
                console.log("selectedCombo-" + selectedConfigurationName);
                singleConfigurationModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Configuration";
                oAttributeMapData.Condition = [{
                    ColumnName: "ConfigurationName",
                    Value: selectedConfigurationName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName    = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0 && data[0] != undefined) {
                            console.log('singleWorkInsModel-', data);
                            configurationDescTF.setValue(data[0].ConfigurationDescription);
                            serQuantityTF.setValue(data[0].SerializationLotQuantity);
                            if (data[0].PrefixObject != undefined) prefixDropBox.setValue(data[0].PrefixObject.PrefixName);
                            if (data[0].IndustryObject != undefined) industryDropBox.setValue(data[0].IndustryObject.IndustryName);
                            mtsoDropBox.setValue(data[0].ManufacturedToStockOrder);
                            timeZoneDropBox.setValue(data[0].TimeZone);
                            console.log("Value when empty=" + data[0]);
                            if (data[0].ConfigurationStatus == "TRUE") {
                                configurationStatusCB.setChecked(true);
                                configurationStatusCB.setText("Active");
                                configurationStatusCB.setEnabled(false);
                            } else {
                                configurationStatusCB.setChecked(false);
                                configurationStatusCB.setText("Inactive");
                                configurationStatusCB.setEnabled(true);
                            }
                            if (data[0].EnforceCertification == "TRUE") {
                                enforceCertificationCB.setChecked(true);
                                enforceCertificationCB.setText("Active");
                            } else {
                                enforceCertificationCB.setChecked(false);
                                enforceCertificationCB.setText("Inactive");
                            }
                            if (data[0].ESignature == "TRUE") {
                                eSignatureCB.setChecked(true);
                                eSignatureCB.setText("Active");
                            } else {
                                eSignatureCB.setChecked(false);
                                eSignatureCB.setText("Inactive");
                            }
                            if (data[0].ESignature == "TRUE") {
                                amtsCB.setChecked(true);
                                amtsCB.setText("True");
                            } else {
                                amtsCB.setChecked(false);
                                amtsCB.setText("False");
                            }
                            if (data[0].SerializationAllowed == "TRUE") {
                                serAllowedCB.setChecked(true);
                                serAllowedCB.setText("True");
                            } else {
                                serAllowedCB.setChecked(false);
                                serAllowedCB.setText("False");
                            }
                            if (data[0].NCR == "TRUE") {
                                NCRCB.setChecked(true);
                                NCRCB.setText("Active");
                            } else {
                                NCRCB.setChecked(false);
                                NCRCB.setText("Inactive");
                            }
                        }
                    }
                });
               
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
            
            prefixLabel = new sap.ui.commons.Label({
                text: "Select Prefix:",
                labelFor: "prefixDropbox"
            });
            
            prefixDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            prefixDropBox.setPlaceholder("Select Prefix");
            industryLabel = new sap.ui.commons.Label({
                text: "Select Industry:",
                labelFor: "industryDropbox"
            });
            
            industryDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            industryDropBox.setPlaceholder("Select Industry");
            timeZoneLabel = new sap.ui.commons.Label({
                text: "Select TimeZone:",
                labelFor: "TimeZone"
            });;
            timeZoneDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            timeZoneDropBox.setPlaceholder("Select TimeZone");
            for (var index = 0; index < TIMEZONE_DEFAULT.length; index++) {
                timeZoneDropBox.addItem(new sap.ui.core.ListItem({
                    text: TIMEZONE_DEFAULT[index]
                }));
            }
            var prefixTemplate = new sap.ui.core.ListItem({
                text: "{prefixNameList>PrefixName}"
            });
            var prefixComboModel = new sap.ui.model.json.JSONModel();
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Prefix";
            oAttributeMapData.Condition = [];
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(oAttributeMapData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    prefixComboModel.setData({
                        prefixNameList: data
                    });
                    console.log('cols-' + prefixComboModel.getJSON());
                    sap.ui.getCore().setModel(prefixComboModel, "prefixNameList");
                    prefixDropBox.bindItems("prefixNameList>/prefixNameList", prefixTemplate);
                    console.log('values binded');
                }
            });
            var industryTemplate = new sap.ui.core.ListItem({
                text: "{industryNameList>IndustryName}"
            });
            var industryComboModel = new sap.ui.model.json.JSONModel();
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Industry";
            oAttributeMapData.Condition = [];
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(oAttributeMapData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    industryComboModel.setData({
                        industryNameList: data
                    });
                    console.log('cols-' + industryComboModel.getJSON());
                    sap.ui.getCore().setModel(industryComboModel, "industryNameList");
                    industryDropBox.bindItems("industryNameList>/industryNameList", industryTemplate);
                    console.log('values binded');
                }
            });
            mtsoLabel = new sap.ui.commons.Label({
                text: "Manufactured-To-Stock Order:",
                labelFor: "mtsoDropBox"
            });
            mtsoDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            mtsoDropBox.setPlaceholder("Select MTSO");
            for (var index = 0; index < MTSO.length; index++) mtsoDropBox.addItem(new sap.ui.core.ListItem({
                text: MTSO[index]
            }));
        }
        function verifyInputField() {
            if (!configurationNameFlag || configurationNameCombo.getValue() == '') {
                configurationNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Configuration Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!configurationDescTFFlag) {
                configurationDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            if (serQuantityTF.getValue() == 0 || serQuantityTF.getValue() == "") {
                mbox("ERROR", "Serialization Lot Quantity", "This field should not be zero or empty !");
                serQuantityTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        function createConfiguration() {
            var createJSONData = {};
            var data = {};
            var configurationName = configurationNameCombo.getValue().trim();
            objectKeyGlobal = configurationName;
            if (verifyInputField()) {
                data.ConfigurationName = configurationName;
                data.ConfigurationDescription = configurationDescTF.getValue();
                data.SerializationLotQuantity = parseFloat(serQuantityTF.getValue());
                var prefixValue = prefixDropBox.getValue();
                var oJSONEntityData = {
                    SubEntity: "Prefix",
                    Key: {
                        PrefixName: prefixValue
                    }
                };
                data.PrefixObject = oJSONEntityData;
                var industryValue = industryDropBox.getValue();
                var oJSONEntityData = {
                    SubEntity: "Industry",
                    Key: {
                        IndustryName: industryValue
                    }
                };
                data.IndustryObject = oJSONEntityData;
                data.ManufacturedToStockOrder = mtsoDropBox.getValue();
                if (configurationStatusCB.getChecked()) data.ConfigurationStatus = "TRUE";
                else data.ConfigurationStatus = "FALSE";
                if (enforceCertificationCB.getChecked()) data.EnforceCertification = "TRUE";
                else data.EnforceCertification = "FALSE";
                if (eSignatureCB.getChecked()) data.ESignature = "TRUE";
                else data.ESignature = "FALSE";
                if (amtsCB.getChecked()) data.AllowManufacturedToStock = "TRUE";
                else data.AllowManufacturedToStock = "FALSE";
                if (serAllowedCB.getChecked()) data.SerializationAllowed = "TRUE";
                else data.SerializationAllowed = "FALSE";
                if (NCRCB.getChecked()) data.NCR = "TRUE";
                else data.NCR = "FALSE";
                data.TimeZone = timeZoneDropBox.getValue();
                createJSONData.EntityName = "Configuration";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    ConfigurationName: configurationName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        if (configurationStatusCB.getChecked()) {
                            CONFIGURATION_NAME = configurationName;
                            var createJSONDataValue = {};
                            createJSONDataValue.EntityName = "Configuration";
                            createJSONDataValue.ConfigurationName = configurationNameCombo.getValue();
                            console.log("Confdata", createJSONDataValue);
                            createJSONDataValue.schemaName = schemaPackName;
                            createJSONDataValue.cdsName = cdsName;
                            $.ajax({
                                type		: "POST",
                                url			: "/" + schemaPackName + "/xsds/designer/ConfigurationAddOrUpdateService.xsjs",
                                contentType	: "application/json",
                                data		: JSON.stringify(createJSONDataValue),
                                dataType	: "json",
                                beforeSend	: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(data) {
                                    console.log("Object Sucessfully Created");
                                }
                            });
                        }
                        refreshConfigurations();
                        refreshActiveConfiguration();
                    }
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        function refreshConfigurations() {
            var viewData = {};
            viewData.EntityName = "Configuration";
            viewData.Projection = {
                ConfigurationName: true
            };
            viewData.OrderBy = [{
                ColumnName: "ConfigurationName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    var configurationModel = new sap.ui.model.json.JSONModel();
                    configurationModel.setData({
                        configurationRows: data
                    });
                    sap.ui.getCore().setModel(configurationModel, "configurationModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
      
        function deleteConfiguration() {
            var createJSONData = {};
            var configurationName = configurationNameCombo.getValue();
            objectKeyGlobal = configurationName;
            if (verifyInputField()) {
                createJSONData.EntityName = "Configuration";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    ConfigurationName: configurationName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshConfigurations();
                        configurationDescTF.setValue("");
                        serQuantityTF.setValue("");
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

        function refreshActiveConfiguration() {
            var viewData = {};
            viewData.EntityName = "Configuration";
            viewData.Condition = [{
                ColumnName: "ConfigurationStatus",
                Value: "TRUE"
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("Active Configutation is " + data);
                    if (data != null && data.length > 0) {
                        ACTIVE_CONFIGURATION_OBJ = data[0];
                        CONFIGURATION_NAME = ACTIVE_CONFIGURATION_OBJ.ConfigurationName;
                        TIMEZONE = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                        console.log("Active Configutation Name is " + CONFIGURATION_NAME);
                    } else {
                        console.log("Configutation Name is not set and value is " + CONFIGURATION_NAME);
                    }
                }
            });
        }
        
        function setLayouts() {
            configurationModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            configurationModificationLayout.createRow(configurationNameComboLebel, configurationNameCombo);
            configurationModificationLayout.createRow(configurationDescLabel, configurationDescTF);
            configurationModificationLayout.createRow(serQuantityLabel, serQuantityTF);
            configurationModificationLayout.createRow(prefixLabel, prefixDropBox);
            configurationModificationLayout.createRow(industryLabel, industryDropBox);
            configurationModificationLayout.createRow(mtsoLabel, mtsoDropBox);
            configurationModificationLayout.createRow(configurationStatusLable, configurationStatusCB);
            configurationModificationLayout.createRow(enforceCertificationLable, enforceCertificationCB);
            configurationModificationLayout.createRow(eSignatureLable, eSignatureCB);
            configurationModificationLayout.createRow(amtsLable, amtsCB);
            configurationModificationLayout.createRow(serAllowedLable, serAllowedCB);
            configurationModificationLayout.createRow(NCRLable, NCRCB);
            configurationModificationLayout.createRow(timeZoneLabel, timeZoneDropBox);
            configurationModificationLayout.createRow(createConfigurationButton, deleteConfigurationButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            configurationModificationLayout.createRow(serverResponseMLC);
        }
        return configurationModificationLayout;
    }
});