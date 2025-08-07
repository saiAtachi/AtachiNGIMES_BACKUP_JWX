var attributeTypeConfigDB = null;

function getConfigCombinedKey(data, name, revision) {
    var resultArray = [];
    for (var index = 0; index < data.length; index++) {
        var result = "";
        result = data[index][name] + "__" + data[index][revision];
        resultArray[index] = {
            MemberName: result
        };
    }
    return resultArray;
}
sap.ui.jsview("com.atachi.base.config.config_modification", {
    getControllerName: function() {
        return "com.atachi.base.config.config_modification";
    },
    createContent: function(oController) {
        var configNameCombo 			= null;
        var configNameComboLebel 		= null;
        var configEntityTypeLabel		= null;
        var configEntityTypeCombo 		= null;
        var saveConfigButton 			= null;
        var deleteConfigButton 			= null;
        var configModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed	: true,
            width		: '800px',
            columns		: 5,
            widths		: ['160px', '160px', '150px', '150px', '50px', '120px']
        });
        configNameFlag 				= true;
        configEntityTypeComboFlag	= true;
        createConfigComponents();
        console.log("Configuration Components Initialized");
        console.log(configKeyGlobal+"<>"+configEntityType);
        if (configKeyGlobal != configEntityType) {
            console.log("Configuration Variable spitted");
            var tempValue = configKeyGlobal.split("..");
            if (tempValue.length == 2) {
                configEntityName = tempValue[0];
                configKeyGlobal = tempValue[1];
            } else if (tempValue.length == 1) {
                configEntityName = tempValue[0];
            }
            configEntityTypeCombo.setValue(configEntityName);
            configNameCombo.setValue(configKeyGlobal);
            console.log("Configuration Variable spitted");
            console.log("Configuration Layout setted");
        }
        setLayouts();

        function createConfigComponents() {
        	
        	
                configNameCombo = new sap.ui.commons.DropdownBox({
                    maxPopupItems: 8
                });
                configNameCombo.setPlaceholder("Enter Config Name");
                configNameCombo.setTooltip("This field should be Alphabet or Numeric");
                configNameCombo.setEditable(true);
                configNameComboTemplate = new sap.ui.core.ListItem({
                    text	: "{distinctConfig>ConfigName}"
                });
                configNameComboLebel = new sap.ui.commons.Label({
                    text		: "Configuration Name:",
                    required	: true,
                    labelFor	: "configNameCombo"
                });
                configEntityTypeLabel = new sap.ui.commons.Label({
                    text		: configEntityType + " Name:",
                    labelFor	: "configEntityTypeCombo"
                });
                configEntityTypeCombo = new sap.ui.commons.DropdownBox({
                    maxPopupItems	: 8
                });
                configEntityTypeTemplate = new sap.ui.core.ListItem({
                    text	: "{configEntityTypeModel>MemberName}"
                });
                configNameTemplate = new sap.ui.core.ListItem({
                    text	: "{ConfigurationDistinctModel>ConfigurationName}"
                });
                var configEntityTypeModel = new sap.ui.model.json.JSONModel();
                var isValidStdObject 			= true;
                var oAttributeMapData 			= {};
                oAttributeMapData.EntityName 	= configEntityType;
                oAttributeMapData.schemaName 	= schemaPackName;
                oAttributeMapData.cdsName 		= cdsName;
                switch (configEntityType) {
                    case "ApplicationUser":
                        oAttributeMapData.Projection = {
                            UserId: "MemberName"
                        };
                        break;
                    case "Bom":
                        oAttributeMapData.Projection = {
                            BomName: true,
                            BomRevision: true
                        };
                        break;
                    case "Part":
                        oAttributeMapData.Projection = {
                            PartName: true,
                            PartRevision: true
                        };
                        oAttributeMapData.Condition = [{
                            ColumnName: "PartType",
                            Value: "PRODUCT",
                            ConType: "or"
                        }, {
                            ColumnName: "PartType",
                            Value: "SEMI-FINISHED",
                            ConType: "or"
                        }];
                        break;
                    case "BomItem":
                        oAttributeMapData.Projection = {
                            BomItemName: "MemberName"
                        };
                        break;
                    case "Certification":
                        oAttributeMapData.Projection = {
                            CertificationName: "MemberName"
                        };
                        break;
                    case "Rule":
                        oAttributeMapData.Projection = {
                            RuleName: "MemberName"
                        };
                        break;
                    case "Email":
                        oAttributeMapData.Projection = {
                            EmailName: "MemberName"
                        };
                        break;
                    case "CheckList":
                        oAttributeMapData.Projection = {
                            CheckListName: "MemberName"
                        };
                        break;
                    case "Configuration":
                        oAttributeMapData.Projection = {
                            ConfigurationName: "MemberName"
                        };
                        break;
                    case "Customer":
                        oAttributeMapData.Projection = {
                            CustomerName: true,
                            AddressType: true
                        };
                        break;
                    case "DataCollectionSet":
                        oAttributeMapData.Projection = {
                            DcsName: "MemberName"
                        };
                        break;
                    case "Equipment":
                        oAttributeMapData.Projection = {
                            EquipmentName: "MemberName"
                        };
                        break;
                    case "Factory":
                        oAttributeMapData.Projection = {
                            FactoryName: "MemberName"
                        };
                        break;
                    case "Operation":
                        oAttributeMapData.Projection = {
                            OperationName: "MemberName"
                        };
                        break;
                    case "Label":
                        oAttributeMapData.Projection = {
                            LabelName: "MemberName"
                        };
                        break;
                    case "Industry":
                        oAttributeMapData.Projection = {
                            IndustryName: "MemberName"
                        };
                        break;
                    case "PageDetails":
                        oAttributeMapData.Projection = {
                            PageDetailsName: "MemberName"
                        };
                        break;
                    case "Privileges":
                        oAttributeMapData.Projection = {
                            PrivilegesName: "MemberName"
                        };
                        break;
                    case "ProductionLine":
                        oAttributeMapData.Projection = {
                            ProductionLineName: "MemberName"
                        };
                        break;
                    case "ReasonCodes":
                        oAttributeMapData.Projection = {
                            ReasonCodesName: "MemberName"
                        };
                        break;
                    case "Roles":
                        oAttributeMapData.Projection = {
                            RolesName: "MemberName"
                        };
                        break;
                    case "WorkCenter":
                        oAttributeMapData.Projection = {
                            WorkCenterName: "MemberName"
                        };
                        break;
                    case "WorkflowStep":
                        oAttributeMapData.Projection = {
                            WorkflowId: "MemberName"
                        };
                        break;
                    case "Workflow":
                        oAttributeMapData.Projection = {
                            WorkflowName: "MemberName"
                        };
                        break;
                    case "WorkInstruction":
                        oAttributeMapData.Projection = {
                            WorkInstructionName: "MemberName"
                        };
                        break;
                    case "Specification":
                        oAttributeMapData.Projection = {
                            SpecificationName: "MemberName"
                        };
                        break;
                    case "EProcedure":
                        oAttributeMapData.Projection = {
                            EProcedureName: "MemberName"
                        };
                        break;
                    default:
                        isValidStdObject = false;
                }
                if (isValidStdObject) {
                    $.ajax({
                        type				: "POST",
                        url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType			: "application/json",
                        data				: JSON.stringify(oAttributeMapData),
                        dataType			: "json",
                        beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success				: function(data) {
                            if (configEntityType == "Part") {
                                data = getConfigCombinedKey(data, "PartName", "PartRevision");
                            }
                            configEntityTypeModel.setData({
                                configEntityTypeRows: data
                            });
                            console.log('configEntityTypeModel=', configEntityTypeModel);
                            sap.ui.getCore().setModel(configEntityTypeModel, "configEntityTypeModel");
                            configEntityTypeCombo.bindItems("configEntityTypeModel>/configEntityTypeRows", configEntityTypeTemplate);
                        }
                    });
                }
                var ConfigurationDistinctModel = new sap.ui.model.json.JSONModel();
                
                var viewData 				= {};
                viewData.EntityName 		= "Configuration";
                viewData.Projection 		= {
                    ConfigurationName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName		: "ConfigurationName",
                    Desc			: false
                }];
                viewData.schemaName 		= schemaPackName;
                viewData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        ConfigurationDistinctModel.setData({
                            configNameList: data
                        });
                        sap.ui.getCore().setModel(ConfigurationDistinctModel, "ConfigurationDistinctModel");
                        configNameCombo.bindItems("ConfigurationDistinctModel>/configNameList", configNameTemplate);
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                    },
                });
               
                saveConfigButton = new sap.ui.commons.Button({
                    text	: "Save Configuration",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: createConfig
                });
               
                deleteConfigButton = new sap.ui.commons.Button({
                    text	: "Delete  Configuration",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: deleteConfig
                });
                configNameCombo.attachChange(function() {
                    selectedConfigName 	= configNameCombo.getValue();
                    configKeyGlobal 	= selectedConfigName;
                });
                ServerResponse = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H5
                });
            }
        function verifyInputField() {
                if (!configNameFlag || configNameCombo.getValue() == '') {
                    configNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Config Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!configEntityTypeComboFlag) {
                    configEntityTypeCombo.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                } else if (configEntityTypeCombo.getValue() == '') {
                    configEntityTypeCombo.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
           
        function getDateAsMMDDYYYY() {
                var date = new Date();
                var monthValue;
                var dayValue;
                if (date.getMonth() < 9) monthValue = "0" + (date.getMonth() + 1);
                else monthValue = "" + date.getMonth();
                if (date.getDate() < 10) dayValue = "0" + date.getDate();
                else dayValue = "" + date.getDate();
                return monthValue + dayValue + date.getFullYear();
            }
        function createConfig() {
                var data = {};
                var configName = configNameCombo.getValue();
                configKeyGlobal = configName;
                if (verifyInputField()) {
                    var createJSONData 					= {};
                    data.ConfigurationName 				= configName;
                    data.EntityName 					= configEntityTypeCombo.getValue();
                    configEntityName 					= data.EntityName;
                    data.EntityType 					= configEntityType;
                    data.AttributeValues 				= "";
                    createJSONData.JSONEntityData 		= data;
                    createJSONData.schemaName 			= schemaPackName;
                    createJSONData.cdsName 				= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/configuration/CreateConfigValuesService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refrshConfigurationValues();
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields11111111.");
                }
            }
        function refrshConfigurationValues() {
                var viewData 				= {};
                viewData.EntityName 		= "ConfigurationValues";
                viewData.Condition 			= [{
                    ColumnName		: "ConfigurationAttribute.EntityType",
                    Value			: configEntityType
                }];
                viewData.Projection = {
                    EntityName			: true,
                    ConfigurationName	: true
                };
                viewData.OrderBy = [{
                    ColumnName		: "EntityName",
                    Desc			: false
                }, {
                    ColumnName		: "ConfigurationName",
                    Desc			: false
                }];
                viewData.schemaName 	= schemaPackName;
                viewData.cdsName 		= cdsName;
                console.log("configEntityType", configEntityType + "ConfigurationName", configKeyGlobal);
                $.ajax({
                    type				: "POST",
                    url					: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                    contentType			: "application/json",
                    data				: JSON.stringify(viewData),
                    dataType			: "json",
                    beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success				: function(data) {
                        var combinedData = getCombinedKey(data, "ConfigName");
                        var baseConfigModel = new sap.ui.model.json.JSONModel();
                        baseConfigModel.setData({
                            configRows: combinedData
                        });
                        var modelValue = "baseConfigModel" + configEntityType;
                        console.log("modelValue" + modelValue);
                        sap.ui.getCore().setModel(baseConfigModel, modelValue);
                        try {
                            attributeTypeConfigDB.fireChange();
                        } catch (exception) {
                            console.log("Ignore this Message=" + exception.message);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
           
        function deleteConfig() {
                var deleteJSONData 				= {};
                deleteJSONData.EntityName 		= "ConfigurationValues";
                var configName 					= configNameCombo.getValue();
                configKeyGlobal 				= configName;
                deleteJSONData.KeyData			= {
                    ConfigurationName	: configName,
                    EntityName			: configEntityTypeCombo.getValue()
                };
                deleteJSONData.schemaName 		= schemaPackName;
                deleteJSONData.cdsName 			= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/configuration/DeleteConfigValuesService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(deleteJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(response) {
                        ServerResponse.setText(response);
                        configNameCombo.setValue("");
                        configEntityTypeCombo.setValue("");
                        refrshConfigurationValues();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
               
            }
           
        function setLayouts() {
            configModificationLayout.createRow(configEntityTypeLabel, configEntityTypeCombo);
            configModificationLayout.createRow(configNameComboLebel, configNameCombo);
            configModificationLayout.createRow(saveConfigButton, deleteConfigButton);
            listBoxPenal = createPanelAndView("Group Items", "com.atachi.base.config.listbox_search");
            listBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            listBoxMLC.setColSpan(6);
            listBoxMLC.addContent(listBoxPenal);
            configModificationLayout.createRow(listBoxMLC);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            configModificationLayout.createRow(serverResponseMLC);
        }
        configEntityTypeCombo.attachChange(function() {
            configEntityName = configEntityTypeCombo.getValue();
        });
        configNameCombo.attachChange(function() {
            configKeyGlobal = configNameCombo.getValue();
        });
        return configModificationLayout;
    }
});