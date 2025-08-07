sap.ui.jsview("com.atachi.base.designer.factory.factory_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.factory.factory_modification";
    },
    createContent: function(oController) {
        var factoryNameCombo		= null;
        var factoryNameComboLebel	= null;
        var factoryDescLabel 		= null;
        var factoryDescTF 			= null;
        var createFactoryButton 	= null;
        var deleteFactoryButton 	= null;
        factoryNameFlag 			= true;
        factoryDescTFFlag 			= true;
        createFactoryComponents();
        setLayouts();
        if (objectKeyGlobal != 'Factory') {
            factoryNameValue = objectKeyGlobal;
            factoryNameCombo.setValue(factoryNameValue);
            try {
                factoryNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                FactoryName: objectKeyGlobal
            };
        }
       
        function createFactoryComponents() {
                factoryNameCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        factoryNameFlag		= false;
                        var currentValue 	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') 
                        	mbox("ERROR", "Factory Name", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length > ValidationLimits.ATA_140_FCTY_FACTORYNAME_MAX_LENGTH) 
                        	mbox("ERROR", "Factory Name", ValidationMessages.ATA_0051_FCTYNAME_LEVEL_LENGTH_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                        	mbox("ERROR", "Factory Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") 
                        	mbox("ERROR", "Factory Name", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            ServerResponse.setText("");
                            factoryNameFlag = true;
                        }
                        AttributeSetView 	= sap.ui.view({
                            viewName	: "com.atachi.base.designer.home.attribute_set_modification",
                            type		: sap.ui.core.mvc.ViewType.JS
                        });
                        AttributeSetPanel.removeAllContent();
                        AttributeSetPanel.addContent(AttributeSetView);
                    }
                });
                factoryNameCombo.setPlaceholder("Enter Factory Name");
                factoryNameCombo.setTooltip("This field should be Alphabet or Numeric");
                factoryNameCombo.setEditable(true);
                factoryNameComboTemplate = new sap.ui.core.ListItem({
                    text: "{distinctFactory>FactoryName}"
                });
                factoryNameComboLebel = new sap.ui.commons.Label({
                    text		: "Factory Name:",
                    required	: true,
                    labelFor	: "factoryNameCombo"
                });
                factoryDescLabel = new sap.ui.commons.Label({
                    text		: "Factory Desc:",
                    labelFor	: "factoryDescTF"
                });
               
                factoryDescTF = new sap.ui.commons.TextField({
                    change: function() {
                        factoryDescTFFlag	= false;
                        var currentValue	= this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_141_FCTY_FACTORYDESC_MAX_LENGTH) mbox("ERROR", "Factory Description", ValidationMessages.ATA_0052_FCTYDESC_LEVEL_LENGTH_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Factory Description", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            factoryDescTFFlag = true;
                        }
                    }
                });
                factoryDescTF.setPlaceholder("Enter Factory Description");
                factoryDescTF.setTooltip("This field should be Alphabet or Numeric");
                
                createFactoryButton = new sap.ui.commons.Button({
                    text	: "Add / Modify Factory",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: createFactory
                });
                
                deleteFactoryButton = new sap.ui.commons.Button({
                    text	: "Remove Factory",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: deleteFactory
                });
               
                factoryNameCombo.attachChange(function() {
                    selectedFactoryName				= factoryNameCombo.getValue();
                    console.log("selectedCombo-" + selectedFactoryName);
                    singleFactoryModel 				= new sap.ui.model.json.JSONModel();
                    var oAttributeMapData 			= {};
                    oAttributeMapData.EntityName 	= "Factory";
                    oAttributeMapData.Condition 	= [{
                        ColumnName	: "FactoryName",
                        Value		: selectedFactoryName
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
                                singleFactoryModel.setData({
                                    factoryValues: data[0]
                                });
                            } else {
                                singleFactoryModel.setData({
                                    factoryValues: {}
                                });
                            }
                            console.log('singleFactoryModel-' + singleFactoryModel.getJSON());
                            sap.ui.getCore().setModel(singleFactoryModel, "SingleFactoryModel");
                            factoryDescTF.bindValue("SingleFactoryModel>/factoryValues/FactoryDescription");
                        },
                        error		: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) 
                            	ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                });
                ServerResponse = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H5
                });
            }
           
        function verifyInputField() {
                if (!factoryNameFlag || factoryNameCombo.getValue() == '') {
                    factoryNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Factory Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!factoryDescTFFlag) {
                    factoryDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
           
        function createFactory() {
                var createJSONData 					= {};
                var data 							= {};
                var factoryName 					= factoryNameCombo.getValue().trim();
                objectKeyGlobal 					= factoryName;
                if (verifyInputField()) {
                    data.FactoryName 				= factoryName;
                    data.FactoryDescription 		= factoryDescTF.getValue();
                    createJSONData.EntityName 		= "Factory";
                    createJSONData.SessionUser 		= sessionUserId;
                    createJSONData.JSONEntityData 	= data;
                    createJSONData.KeyData 			= {
                        FactoryName	: factoryName
                    };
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
                            refreshFactory();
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
            
        function deleteFactory() {	
                var deleteJSONData 				= {};
                var factoryName 				= factoryNameCombo.getValue();
                objectKeyGlobal 				= factoryName;
                deleteJSONData.EntityName 		= "Factory";
                deleteJSONData.SessionUser 		= sessionUserId;
                deleteJSONData.KeyData	 		= {
                    FactoryName	: factoryName
                };
                deleteJSONData.schemaName 		= schemaPackName;
                deleteJSONData.cdsName 			= cdsName;
                $.ajax({
                    type				: "POST",
                    url					: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType			: "application/json",
                    data				: JSON.stringify(deleteJSONData),
                    dataType			: "json",
                    beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success				: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        factoryDescTF.setValue("");
                        refreshFactory();
                    },
                    error				: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function refreshFactory() {
                var viewData 				= {};
                viewData.EntityName 		= "Factory";
                viewData.Projection 		= {
                    FactoryName	: true
                };
                viewData.OrderBy 			= [{
                    ColumnName	: "FactoryName",
                    Desc		: false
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
                    success			: function(response) {
                        var factoryModel = new sap.ui.model.json.JSONModel();
                        console.log("Result==>", response);
                        factoryModel.setData({
                            factoryRows: response
                        });
                        sap.ui.getCore().setModel(factoryModel, "factoryModel");
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function setLayouts() {
            factoryModificationLayout	= new sap.ui.commons.layout.MatrixLayout({
                layoutFixed		: true,
                width			: '680px',
                columns			: 5,
                widths			: ['160px', '160px', '150px', '150px', '50px']
            });
            
            factoryModificationLayout.createRow(factoryNameComboLebel, factoryNameCombo);
            factoryModificationLayout.createRow(factoryDescLabel, factoryDescTF);
            factoryModificationLayout.createRow(createFactoryButton, deleteFactoryButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            factoryModificationLayout.createRow(serverResponseMLC);
        }
        return factoryModificationLayout;
    }
});