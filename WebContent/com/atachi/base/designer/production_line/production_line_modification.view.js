sap.ui.jsview("com.atachi.base.designer.production_line.production_line_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.production_line.production_line_modification";
    		},
    createContent: function(oController) {
    	
		        var productionLineNameCombo 		= null;
		        var productionLineNameComboLebel 	= null;
		        var productionLineDescLabel 		= null;
		        var productionLineDescTF 			= null;
		        var createProductionLineButton 		= null;
		        var deleteProductionLineButton 		= null;
		        productionLineNameFlag 				= true;
		        productionLineDescTFFlag 			= true;
		        createProductionLineComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'ProductionLine') {
		            productionLineNameValue = objectKeyGlobal;
		            productionLineNameCombo.setValue(productionLineNameValue);
		            try {
		                productionLineNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                ProductionLineName: objectKeyGlobal
		            };
		        }
		        
		        
		        function createProductionLineComponents() {
		                productionLineNameCombo = new sap.ui.commons.ComboBox({
		                    change: function() {
		                        productionLineNameFlag = false;
		                        var currentValue = this.getValue();
		                        this.setValueState(sap.ui.core.ValueState.Error);
		                        if (currentValue == '')
		                        	mbox("ERROR", "ProductionLine Name", ValidationMessages.ATA_0016_EMPTY);
		                        else if (currentValue.length > ValidationLimits.ATA_133_PRODUCTION_PRDT_NAME_MAX_LENGTH) 
		                        	mbox("ERROR", "ProductionLine Name", ValidationMessages.ATA_0045_PRODUCTIONLINE_NAME_MAX_ERROR);
		                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
		                        	mbox("ERROR", "ProductionLine Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                        else if (currentValue.charAt("0") == " ") 
		                        	mbox("ERROR", "ProductionLine Name", ValidationMessages.ATA_0016_EMPTY);
		                        else {
		                            this.setValueState(sap.ui.core.ValueState.Success);
		                            productionLineNameFlag = true;
		                        }
		                        AttributeSetView = sap.ui.view({
		                            viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                            type: sap.ui.core.mvc.ViewType.JS
		                        });
		                        AttributeSetPanel.removeAllContent();
		                        AttributeSetPanel.addContent(AttributeSetView);
		                    }
		                });
		                productionLineNameCombo.setEditable(true);
		                productionLineNameCombo.setPlaceholder("Enter ProductionLine Name");
		                productionLineNameCombo.setTooltip("This field must be Alpha Numeric");
		                productionLineNameComboTemplate = new sap.ui.core.ListItem({
		                    text: "{distinctProductionLine>ProductionLineName}"
		                });
		                
		                productionLineNameComboLebel = new sap.ui.commons.Label({
		                    text	: "ProductionLine Name:",
		                    required: true,
		                    labelFor: "productionLineNameCombo"
		                });
		                
		                productionLineDescLabel = new sap.ui.commons.Label({
		                    text	: "ProductionLine Desc:",
		                    labelFor: "productionLineDescTF"
		                });
		                
		                productionLineDescTF = new sap.ui.commons.TextField({
		                    change: function() {
		                        productionLineDescTFFlag = false;
		                        var currentValue 		= this.getValue();
		                        this.setValueState(sap.ui.core.ValueState.Error);
		                        if (currentValue.length > ValidationLimits.ATA_134_PRODUCTION_PRDT_DESC_MAX_LENGTH)
		                        	mbox("ERROR", "ProductionLine Description", ValidationMessages.ATA_0046_PRODUCTIONLINE_DESC_MAX_ERROR);
		                        else if (currentValue.charAt("0") == " ")
		                        	mbox("ERROR", "ProductionLine Description", ValidationMessages.ATA_0016_EMPTY);
		                        else {
		                            this.setValueState(sap.ui.core.ValueState.Success);
		                            productionLineDescTFFlag = true;
		                        }
		                    }
		                });
		                
		                productionLineDescTF.setPlaceholder("Enter ProductionLine Description");
		                productionLineDescTF.setTooltip("This field must be Alpha Numeric");
		                
		                createProductionLineButton = new sap.ui.commons.Button({
		                    text	: "Add / Modify ProductionLine",
		                    style	: sap.ui.commons.ButtonStyle.Accept,
		                    press	: createProductionLine
		                });
		                
		                deleteProductionLineButton = new sap.ui.commons.Button({
		                    text	: "Remove ProductionLine",
		                    style	: sap.ui.commons.ButtonStyle.Accept,
		                    press	: deleteProductionLine
		                });
		                
		                productionLineNameCombo.attachChange(function() {
		                		ServerResponse.setText("");
			                    selectedProductionLineName = productionLineNameCombo.getValue();
			                    console.log("selectedCombo-" + selectedProductionLineName);
			                    singleProductionLineModel = new sap.ui.model.json.JSONModel();
			                    var oAttributeMapData        = {};
			                    oAttributeMapData.EntityName = "ProductionLine";
			                    oAttributeMapData.Condition  = [{
			                        ColumnName: "ProductionLineName",
			                        Value: selectedProductionLineName
			                    }];
			                    oAttributeMapData.schemaName = schemaPackName;
			                    oAttributeMapData.cdsName    = cdsName;
			                    
			                    $.ajax({
				                        type		: "POST",
				                        url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                        contentType	: "application/json",
				                        data		: JSON.stringify(oAttributeMapData),
				                        dataType	: "json",
				                        beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                        complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                        success: function(data) {
				                            if (data != "") {
				                                singleProductionLineModel.setData({
				                                    productionLineValues: data[0]
				                                });
				                                console.log('singleProductionLineModel-' + singleProductionLineModel.getJSON());
				                                sap.ui.getCore().setModel(singleProductionLineModel, "singleProductionLineModel");
				                                productionLineDescTF.bindValue("singleProductionLineModel>/productionLineValues/ProductionLineDescription");
				                            } else {
				                                productionLineDescTF.setValue("");
				                            }
				                        },error: function(response) {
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
		                if (!productionLineNameFlag || productionLineNameCombo.getValue() == '') {
		                    productionLineNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                    mbox("ERROR", "ProductionLine Name", ValidationMessages.ATA_0016_EMPTY);
		                    return false;
		                } else if (!productionLineDescTFFlag) {
		                    productionLineDescTF.setValueState(sap.ui.core.ValueState.Error);
		                    return false;
		                }
		                return true;
		            }
		        
		        function createProductionLine() {
		                var createJSONData 		= {};
		                var data 				= {};
		                var productionLineName 	= productionLineNameCombo.getValue().trim();
		                objectKeyGlobal 		= productionLineName;
		                if (verifyInputField()) {
		                    data.ProductionLineName 		= productionLineName;
		                    data.ProductionLineDescription 	= productionLineDescTF.getValue();
		                    createJSONData.EntityName 		= "ProductionLine";
		                    createJSONData.SessionUser 		= sessionUserId;
		                    createJSONData.JSONEntityData 	= data;
		                    createJSONData.KeyData = {
		                        ProductionLineName: productionLineName
		                    };
		                    ENTITY_BASED_KEY = createJSONData.KeyData;
		                    
		                    createJSONData.schemaName = schemaPackName;
		                    createJSONData.cdsName    = cdsName;
		                    
		                    
		                    $.ajax({
			                        type		: "POST",
			                        url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
			                        contentType	: "application/json",
			                        data		: JSON.stringify(createJSONData),
			                        dataType	: "json",
			                        beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                        complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			                        success: function(response) {
			                            console.log("Result==>", response);
			                            ServerResponse.setText(JSON.stringify(response));
			                            refreshProductionLine();
			                        },error: function(response) {
			                            console.log("Request Failed==>", response);
			                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                            else ServerResponse.setText("Invalid Service Name");
			                        },
		                    });
		                }else {
		                    ServerResponse.setText("Please correct the input fields.");
		                }
		            }
		        
		        function deleteProductionLine() {
		                var deleteJSONData 			= {};
		                var productionLineName 		= productionLineNameCombo.getValue();
		                objectKeyGlobal 			= productionLineName;
		                deleteJSONData.EntityName 	= "ProductionLine";
		                deleteJSONData.SessionUser 	= sessionUserId;
		                deleteJSONData.KeyData = {
		                    ProductionLineName: productionLineName
		                };
		                ENTITY_BASED_KEY = deleteJSONData.KeyData;
		                
		                deleteJSONData.schemaName = schemaPackName;
		                deleteJSONData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(deleteJSONData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(response) {
			                        console.log("Result==>", response);
			                        ServerResponse.setText(JSON.stringify(response));
			                        refreshProductionLine();
			                        productionLineNameCombo.setValue("");
			                        productionLineDescTF.setValue("");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                 });
		          }
		        
		        
		        function refreshProductionLine() {
		                var viewData 		= {};
		                viewData.EntityName = "ProductionLine";
		                viewData.Projection = {
		                    ProductionLineName: true
		                };
		                viewData.OrderBy = [{
		                    ColumnName	: "ProductionLineName",
		                    Desc		: false
		                }];
		                 
		                viewData.schemaName = schemaPackName;
		                viewData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(viewData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success: function(response) {
			                        console.log("Result==>", response);
			                        var productionLineModel = new sap.ui.model.json.JSONModel();
			                        productionLineModel.setData({
			                            productionLineRows: response
			                        });
			                        sap.ui.getCore().setModel(productionLineModel, "productionLineModel");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		        
		        function setLayouts() {
		            productionLineModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed		: true,
		                width			: '680px',
		                columns			: 5,
		                widths			: ['200px', '200px', '150px', '110px', '10px']
		            });
		            productionLineModificationLayout.createRow(productionLineNameComboLebel, productionLineNameCombo);
		            productionLineModificationLayout.createRow(productionLineDescLabel, productionLineDescTF);
		            productionLineModificationLayout.createRow(createProductionLineButton, deleteProductionLineButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            productionLineModificationLayout.createRow(serverResponseMLC);
		        }
		        return productionLineModificationLayout;
    }
});
