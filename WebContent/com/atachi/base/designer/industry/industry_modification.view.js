sap.ui.jsview("com.atachi.base.designer.industry.industry_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.industry.industry_modification";
    },
    createContent: function(oController) {
        var industryNameCombo			= null;
        var industryNameComboLebel		= null;
        var industryDescIndustry 		= null;
        var industryDescTF 				= null;
        var createIndustryButton 		= null;
        var deleteIndustryButton 		= null;
        industryNameFlag 				= true;
        industryDescTFFlag 				= true;
        createIndustryComponents();
        setLayouts();
        if (objectKeyGlobal != 'Industry') {
            industryNameValue 	= objectKeyGlobal;
            industryNameCombo.setValue(industryNameValue);
            try {
                industryNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                IndustryName	: objectKeyGlobal
            };
        }
        
        function createIndustryComponents() {
                industryNameCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        industryNameFlag 	= false;
                        var currentValue 	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", "Industry Name", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Industry Name", ValidationMessages.ATA_0116_INDUSTRYNAME_LEVEL_LENGTH_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Industry Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Industry Name", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            ServerResponse.setText("");
                            industryNameFlag = true;
                        }
                        AttributeSetView = sap.ui.view({
                            viewName	: "com.atachi.base.designer.home.attribute_set_modification",
                            type		: sap.ui.core.mvc.ViewType.JS
                        });
                        AttributeSetPanel.removeAllContent();
                        AttributeSetPanel.addContent(AttributeSetView);
                    }
                });
                industryNameCombo.setPlaceholder("Enter Industry Name");
                industryNameCombo.setTooltip("This field should be Alphabet");
                industryNameCombo.setEditable(true);
                industryNameComboTemplate = new sap.ui.core.ListItem({
                    text	: "{distinctIndustry>IndustryName}"
                });
                industryNameComboLebel = new sap.ui.commons.Label({
                    text		: "Industry Name:",
                    required	: true,
                    industryFor	: "industryNameCombo"
                });
                industryDescIndustry = new sap.ui.commons.Label({
                    text		: "Industry Desc:",
                    industryFor	: "industryDescTF"
                });
                
                industryDescTF = new sap.ui.commons.TextField({
                    change: function() {
                        industryDescTFFlag	= false;
                        var currentValue	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Industry Description", ValidationMessages.ATA_0080_INDUSDESC_LENGTH_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Industry Description", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            industryDescTFFlag = true;
                        }
                    }
                });
                industryDescTF.setPlaceholder("Enter Industry Description");
                industryDescTF.setTooltip("This field must be Alpha Numeric");
                createIndustryButton 	= new sap.ui.commons.Button({
                    text	: "Add / Modify Industry",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: createIndustry
                });
               
                deleteIndustryButton 	= new sap.ui.commons.Button({
                    text	: "Delete Industry",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: deleteIndustry
                });
                
                industryNameCombo.attachChange(function() {
                    selectedIndustryName 			= industryNameCombo.getValue();
                    singleIndustryModel 			= new sap.ui.model.json.JSONModel();
                    var oAttributeMapData 			= {};
                    oAttributeMapData.EntityName	= "Industry";
                    oAttributeMapData.Condition 	= [{
                        ColumnName	: "IndustryName",
                        Value		: selectedIndustryName
                    }];
                    oAttributeMapData.schemaName 	= schemaPackName;
                    oAttributeMapData.cdsName 		= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(oAttributeMapData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            if (data.length > 0) {
                                console.log('singleWorkInsModel-' + data);
                                singleIndustryModel.setData({
                                    industryValues: data[0]
                                });
                            } else {
                                singleIndustryModel.setData({
                                    industryValues: {}
                                });
                            }
                            console.log('singleIndustryModel-' + singleIndustryModel.getJSON());
                            sap.ui.getCore().setModel(singleIndustryModel, "singleIndustryModel");
                            industryDescTF.bindValue("singleIndustryModel>/industryValues/IndustryDescription");
                        },
                        error			: function(response) {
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
            
        function verifyInputField() {
                if (!industryNameFlag || industryNameCombo.getValue() == '') {
                    industryNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Industry Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!industryDescTFFlag) {
                    industryDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
            
        function createIndustry() {
                var createJSONData 			= {};
                var data 					= {};
                var industryName 			= industryNameCombo.getValue().trim();
                objectKeyGlobal 			= industryName;
                if (verifyInputField()) {
                    data.IndustryName 				= industryName;
                    data.IndustryDescription 		= industryDescTF.getValue();
                    createJSONData.EntityName 		= "Industry";
                    createJSONData.SessionUser 		= sessionUserId;
                    createJSONData.JSONEntityData 	= data;
                    createJSONData.KeyData = {
                        IndustryName: industryName
                    };
                    data.adminUserId 				= sessionUserId;
                    createJSONData.schemaName 		= schemaPackName;
                    createJSONData.cdsName 			= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refreshIndustry();
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
        function deleteIndustry() {
                var deleteJSONData 				= {};
                var industryName 				= industryNameCombo.getValue();
                objectKeyGlobal 				= industryName;
                deleteJSONData.EntityName 		= "Industry";
                deleteJSONData.SessionUser 		= sessionUserId;
                deleteJSONData.KeyData 			= {
                    IndustryName	: industryName
                };
                deleteJSONData.schemaName 	= schemaPackName;
                deleteJSONData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(deleteJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        industryDescTF.setValue("");
                        refreshIndustry();
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
 
        function refreshIndustry() {
                var viewData 			= {};
                viewData.EntityName 	= "Industry";
                viewData.Projection 	= {
                    IndustryName	: true
                };
                viewData.OrderBy 		= [{
                    ColumnName	: "IndustryName",
                    Desc		: false
                }];
                viewData.schemaName 	= schemaPackName;
                viewData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        var industryModel = new sap.ui.model.json.JSONModel();
                        industryModel.setData({
                            industryRows	: data
                        });
                        sap.ui.getCore().setModel(industryModel, "industryModel");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        function setLayouts() {
            industryModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed	: true,
                width		: '680px',
                columns		: 5,
                widths		: ['200px', '200px', '150px', '110px', '10px']
            });
            
            industryModificationLayout.createRow(industryNameComboLebel, industryNameCombo);
            industryModificationLayout.createRow(industryDescIndustry, industryDescTF);
            industryModificationLayout.createRow(createIndustryButton, deleteIndustryButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            industryModificationLayout.createRow(serverResponseMLC);
        }
        return industryModificationLayout;
    }
});