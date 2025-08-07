sap.ui.jsview("com.atachi.base.designer.specification.specification_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.specification.specification_modification";
    		},
    createContent: function(oController) {
		        var specificationNameCombo 		= null;
		        var specificationNameComboLebel = null;
		        var workflowNameLabel 			= null;
		        var workflowNameDropBox 		= null;
		        var productionLineLabel 		= null;
		        var productionLineDropBox 		= null;
		        var bomNameLabel 				= null;
		        var bomNameDropBox 				= null;
		        var pbomNameLabel 				= null;
		        var pbomNameDropBox 			= null;
		        var saveSpecificationButton 	= null;
		        var deleteSpecificationButton	= null;
		        
		        specificationNameFlag 		= true;
		        workflowNameDropBoxFlag 	= true;
		        productionLineDropBoxFlag 	= true;
		        createSpecificationComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'Specification') {
		            specificationNameValue = objectKeyGlobal;
		            specificationNameCombo.setValue(specificationNameValue);
		            try {
		                specificationNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                SpecificationName: objectKeyGlobal
		            };
		        }
		        
		        function createSpecificationComponents() {
		            specificationNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    specificationNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "Specification Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_160_SPECIFICATION_NAME_MAX_LENGTH) 
		                    	mbox("ERROR", "Specification Name", ValidationMessages.ATA_0075_SPECIFICATION_NAME_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                    	mbox("ERROR", "Specification Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "Specification Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ServerResponse.setText("");
		                        specificationNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            specificationNameCombo.setPlaceholder("Enter Specification Name");
		            specificationNameCombo.setTooltip("This field should be Alphabet");
		            specificationNameCombo.setEditable(true);
		            
		            specificationNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctSpecificationName>SpecificationName}"
		            });
		            
		            specificationNameComboLebel = new sap.ui.commons.Label({
		                text	: "Specification Name:",
		                required: true,
		                labelFor: "specificationNameCombo"
		            });
		            
		            workflowNameLabel = new sap.ui.commons.Label({
		                text	: "Workflow Name:",
		                labelFor: "workflowNameDropBox"
		            });
		            
		            workflowNameDropBox = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function (){
		                	if(workflowNameDropBox.getValue()!="Select"){
		                		workflowNameDropBox.setValueState(sap.ui.core.ValueState.Success);
		                		return true;
		                	}
		                }
		            });
		            workflowNameDropBox.setPlaceholder("Select Category");
		            
		            bomNameLabel = new sap.ui.commons.Label({
		                text	: "Bom Name:",
		                labelFor: "bomNameDropBox"
		            });
		            bomNameDropBox = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function (){
		                	if(bomNameDropBox.getValue()!="Select"){
		                		bomNameDropBox.setValueState(sap.ui.core.ValueState.Success);
		                		return true;	
		                	}
		                }
		            });
		            bomNameDropBox.setPlaceholder("Select Category");
		            pbomNameLabel = new sap.ui.commons.Label({
		                text: "Pbom Name:",
		                labelFor: "pbomNameDropBox"
		            });
		            
		            pbomNameDropBox = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function () {
		                	if(pbomNameDropBox.getValue()!="Select"){
		                		pbomNameDropBox.setValueState(sap.ui.core.ValueState.Success);
		                		return true;	
		                	}
		                }
		            });
		            pbomNameDropBox.setPlaceholder("Select Category");
		            productionLineLabel = new sap.ui.commons.Label({
		                text: "ProductionLine Object:",
		                labelFor: "productionLineDropBox"
		            });
		            
		            productionLineDropBox = new sap.ui.commons.DropdownBox({
		                maxPopupItems: 8,
		                change : function (){
		                	if(productionLineDropBox.getValue()!="Select"){
		                		productionLineDropBox.setValueState(sap.ui.core.ValueState.Success);
		                		return true;	
		                	}
		                }
		            });
		            productionLineDropBox.setPlaceholder("Select Category");
		       
		            saveSpecificationButton = new sap.ui.commons.Button({
		                text : "Add / Modify Specification",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: function() {
		                    var workflowName = workflowNameDropBox.getValue();
		                    var bomName = bomNameDropBox.getValue();
		                    var pbomName = pbomNameDropBox.getValue();
		                    var productionLine = productionLineDropBox.getValue();
		                    if (workflowName.trim() == "Select") {
		                    	workflowNameDropBox.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "Workflow Name", "Please Select The Workflow Name ");
		                        return false;
		                    } else if (bomName.trim() == "Select") {
		                    	bomNameDropBox.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "Bom Name", "Please Select The Bom Name ");
		                        return false;
		                    } else if (pbomName.trim() == "Select") {
		                    	pbomNameDropBox.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "Pbom Name", "Please Select The Pbom Name ");
		                        return false;
		                    } else if (productionLine.trim() == "Select") {
		                    	productionLineDropBox.setValueState(sap.ui.core.ValueState.Error);
		                        mbox("ERROR", "ProductionLine ", "Please Select The ProductionLine  ");
		                        return false;
		                    } else {
		                        saveSpecification();
		                    }
		                }
		            });
		            
		            deleteSpecificationButton = new sap.ui.commons.Button({
		                text: "Remove Specification",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: deleteSpecification
		            });
		            
		            specificationNameCombo.attachChange(function() {
		                selectedSpecificationName = specificationNameCombo.getValue();
		                console.log("selectedCombo-" + selectedSpecificationName);
		                singlespecificationModel = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData = {};
		                oAttributeMapData.EntityName = "Specification";
		                oAttributeMapData.Condition = [{
		                    ColumnName: "SpecificationName",
		                    Value: selectedSpecificationName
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
			                            singlespecificationModel.setData({
			                                specificationValues: data[0]
			                            });
			                            console.log('singlespecificationModel-' + singlespecificationModel.getJSON());
			                            sap.ui.getCore().setModel(singlespecificationModel, "singlespecificationModel");
			                            workflowNameDropBox.bindValue("singlespecificationModel>/specificationValues/WorkFlowName/WorkflowName");
			                            if (data[0].BomName) bomNameDropBox.setValue(data[0].BomName.BomName + "__" + data[0].BomName.BomRevision);
			                            if (data[0].PbomName) pbomNameDropBox.setValue(data[0].PbomName.PbomName + "__" + data[0].PbomName.PbomRevision);
			                            productionLineDropBox.bindValue("singlespecificationModel>/specificationValues/ProductionLineObject/ProductionLineName");
			                        } else {
			                            workflowNameDropBox.setValue("Select");
			                            bomNameDropBox.setValue("Select");
			                            pbomNameDropBox.setValue("Select");
			                            productionLineDropBox.setValue("Select");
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
		        var viewData = {};
		        viewData.EntityName = "Bom";
		        viewData.Condition = {};
		        viewData.Projection = {
		            BomName: true,
		            BomRevision: true
		        };
		        viewData.OrderBy = [{
		            ColumnName: "BomName",
		            Desc: false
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
			            complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			            success: function(data) {
			                if (data != "") {
			                    bomNameDropBox.addItem(new sap.ui.core.ListItem({
			                        text: "Select"
			                    }));
			                    for (var i = 0; i < data.length; i++) {
			                        bomNameDropBox.addItem(new sap.ui.core.ListItem({
			                            text: data[i].BomName + "__" + data[i].BomRevision
			                        }));
			                    }
			                } else {}
			            },
			            error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) 
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        var viewData = {};
		        viewData.EntityName = "Pbom";
		        viewData.Condition = {};
		        viewData.Projection = {
		            PbomName: true,
		            PbomRevision: true
		        };
		        viewData.OrderBy = [{
		            ColumnName: "PbomName",
		            Desc: false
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
			            success		: function(data) {
			                if (data != "") {
			                    pbomNameDropBox.addItem(new sap.ui.core.ListItem({
			                        text: "Select"
			                    }));
			                    for (var i = 0; i < data.length; i++) {
			                        pbomNameDropBox.addItem(new sap.ui.core.ListItem({
			                            text: data[i].PbomName + "__" + data[i].PbomRevision
			                        }));
			                    }
			                } else {}
			            },
			            error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) 
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        var workflowTemplate = new sap.ui.core.ListItem({
		            text: "{workflowNameList>WorkflowName}"
		        });
		        var workflowComboModel = new sap.ui.model.json.JSONModel();
		        var viewData 		= {};
		        viewData.EntityName = "Workflow";
		        viewData.Condition 	= {};
		        viewData.Projection = {
		            WorkflowName: true
		        };
		        viewData.OrderBy = [{
		            ColumnName: "WorkflowName",
		            Desc: false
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
			            complete: function(data) { sap.ui.core.BusyIndicator.hide();},
			            success: function(data) {
			            	
			                var obj = {};
			                obj.WorkflowName = "Select";
			                data.splice(0, 0, obj);
			                console.log("data issssss" + data.join());
			                workflowComboModel.setData({
			                    workflowNameList: data
			                });
			                console.log('cols-' + workflowComboModel.getJSON());
			                sap.ui.getCore().setModel(workflowComboModel, "workflowNameList");
			                workflowNameDropBox.bindItems("workflowNameList>/workflowNameList", workflowTemplate);
			             
			            },
			            error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) 
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        var productionLineTemplate = new sap.ui.core.ListItem({
		            text: "{productionLineList>ProductionLineName}"
		        });
		        var productionLineComboModel = new sap.ui.model.json.JSONModel();
		        var viewData 		= {};
		        viewData.EntityName = "ProductionLine";
		        viewData.Condition 	= {};
		        viewData.Projection = {
		            ProductionLineName: true
		        };
		        viewData.OrderBy = [{
		            ColumnName: "ProductionLineName",
		            Desc: false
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
			            success		: function(data) {
			            	
			                var obj = {};
			                obj.ProductionLineName = "Select";
			                data.splice(0, 0, obj);
			                console.log("data issssss" + data.join());
			                productionLineComboModel.setData({
			                    productionLineList: data
			                });
			                console.log('cols-' + productionLineComboModel.getJSON());
			                sap.ui.getCore().setModel(productionLineComboModel, "productionLineList");
			                productionLineDropBox.bindItems("productionLineList>/productionLineList", productionLineTemplate);
			            },
			            error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) 
			                	ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        function verifyInputField() {
		            if (!specificationNameFlag || specificationNameCombo.getValue() == '') {
		                specificationNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Specification Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            } else if (!workflowNameDropBoxFlag) {
		                workflowNameDropBox.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            } else if (!productionLineDropBoxFlag) {
		                productionLineDropBox.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            return true;
		        }
		        
		        function saveSpecification() {
		            var createJSONData 		= {};
		            var data 				= {};
		            var specificationName 	= specificationNameCombo.getValue().trim();
		            objectKeyGlobal 		= specificationName;
		            var workflowName 		= workflowNameDropBox.getValue();
		            var productionLineObject = productionLineDropBox.getValue();
		            var bomItem = bomNameDropBox.getValue().split("__");
		            var pbomItem = pbomNameDropBox.getValue().split("__");
		            if (verifyInputField()) {
		                var oJSONEntityData = {
		                    SubEntity: "Bom",
		                    Key: {
		                        BomName: bomItem[0],
		                        BomRevision: bomItem[1]
		                    }
		                };
		                var oJSONEntityData3 = {
		                    SubEntity: "Pbom",
		                    Key: {
		                        PbomName: pbomItem[0],
		                        PbomRevision: pbomItem[1]
		                    }
		                };
		                var oJSONEntityData1 = {
		                    SubEntity: "Workflow",
		                    Key: {
		                        WorkflowName: workflowName
		                    }
		                };
		                var oJSONEntityData2 = {
		                    SubEntity: "ProductionLine",
		                    Key: {
		                        ProductionLineName: productionLineObject
		                    }
		                };
		                data.WorkFlowName 			= oJSONEntityData1;
		                data.ProductionLineObject 	= oJSONEntityData2;
		                data.BomName 				= oJSONEntityData;
		                data.PbomName 				= oJSONEntityData3;
		                data.SpecificationName 		= specificationName;
		                createJSONData.EntityName 	= "Specification";
		                createJSONData.SessionUser 	= sessionUserId;
		                createJSONData.JSONEntityData = data;
		                createJSONData.KeyData = {
		                    SpecificationName: specificationName
		                };
		                ENTITY_BASED_KEY = createJSONData.KeyData;
		                createJSONData.schemaName = schemaPackName;
		                createJSONData.cdsName    = cdsName;

		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(createJSONData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(response) {
			                        console.log("Result==>", response);
			                        ServerResponse.setText(JSON.stringify(response));
			                        refreshSpecification();
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            } else {
		                ServerResponse.setText("Please correct the input fields.");
		            }
		        }
		        
		        function Clear() {
		            workflowNameDropBox.removeAllItems();
		            bomNameDropBox.removeAllItems();
		            pbomNameDropBox.removeAllItems();
		            productionLineDropBox.removeAllItems();
		        }
		        
		        function deleteSpecification() {
		            Clear();
		            var deleteJSONData 		= {};
		            var specificationName 	= specificationNameCombo.getValue();
		            objectKeyGlobal 		= specificationName;
		            deleteJSONData.EntityName = "Specification";
		            deleteJSONData.SessionUser = sessionUserId;
		            deleteJSONData.KeyData = {
		                SpecificationName: specificationName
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
			                complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success: function(response) {
			                    console.log("Result==>", response);
			                    ServerResponse.setText(JSON.stringify(response));
			                    refreshSpecification();
			                    workflowNameDropBox.setValue("");
			                    bomNameDropBox.setValue("");
			                    pbomNameDropBox.setValue("");
			                    productionLineDropBox.setValue("");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        //this function is use to refresh ReasonCodes.
		        function refreshSpecification() {
		            var viewData 		= {};
		            viewData.EntityName = "Specification";
		            viewData.Projection = {
		                SpecificationName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "SpecificationName",
		                Desc: false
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
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    var specificationModel = new sap.ui.model.json.JSONModel();
			                    specificationModel.setData({
			                        specificationRows: response
			                    });
			                    sap.ui.getCore().setModel(specificationModel, "specificationModel");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function setLayouts() {
		            specificationModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed	: true,
		                width		: '680px',
		                columns		: 5,
		                widths		: ['200px', '200px', '150px', '110px', '10px']
		            });
		            
		            specificationModificationLayout.createRow(specificationNameComboLebel, specificationNameCombo);
		            specificationModificationLayout.createRow(workflowNameLabel, workflowNameDropBox);
		            specificationModificationLayout.createRow(bomNameLabel, bomNameDropBox);
		            specificationModificationLayout.createRow(pbomNameLabel, pbomNameDropBox);
		            specificationModificationLayout.createRow(productionLineLabel, productionLineDropBox);
		            specificationModificationLayout.createRow(saveSpecificationButton, deleteSpecificationButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            specificationModificationLayout.createRow(serverResponseMLC);
		        }
		        return specificationModificationLayout;
    }
});