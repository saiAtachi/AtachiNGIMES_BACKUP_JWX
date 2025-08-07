sap.ui.jsview("com.atachi.base.designer.bom.bom_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.bom.bom_modification";
    },
    createContent: function(oController) {
        var bomNameCombo  			= null;
        var bomNameComboLebel 		= null;
        var bomRevisionLabel 		= null;
        var bomRevisionCombo 		= null;
        var bomSourceLabel 			= null;
        var bomSourceTF 			= null;
        var batchQuantityLabel 		= null;
        var batchQuantityTF 		= null;
        var BatchSizeLabel 			= null;
        var BatchSizeTF 			= null;
        var batchUomLabel 			= null;
        var bomUomCombo 			= null;
        var BatchSizeUomLabel 		= null;
        var BatchSizeUomCombo 		= null;
        var createBomButton 		= null;
        var deleteBomButton 		= null;
        bomNameFlag 				= true;
        bomRevisionFlag 			= true;
        bomSourceFlag 				= true;
        batchQuantityFlag 			= true;
        transactionIdFlag 			= true;
        BatchSizeFlag 				= true;
        batchUomFlag 				= true;
        BatchSizeUomCombo 			= true;
        
        BatchSizeUomComboFlag       =true;
        createBomComponents();
        setLayouts();
        uomTemplate = new sap.ui.core.ListItem({
            text: "{UomValuesModel>UOMName}"
        });
        var oAttributeMapData = {};
        bomuomModel = new sap.ui.model.json.JSONModel();
        oAttributeMapData.EntityName = "UOM";
        oAttributeMapData.Projection = {
            UOMName: true,
        };
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName 	 = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(oAttributeMapData),
            dataType	: "json",
            beforeSend	: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete	: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success		: function(data) {
                console.log('>>>>>>' + data);
                var obj = {};
                obj.UOMName = "Select";
                data.splice(0, 0, obj);
                console.log("data issssss" + data.join());
                bomuomModel.setData({
                    UomValuesModel: data
                });
                sap.ui.getCore().setModel(bomuomModel, "UomValuesModel");
                bomUomCombo.bindItems("UomValuesModel>/UomValuesModel", uomTemplate);
                BatchSizeUomCombo.bindItems("UomValuesModel>/UomValuesModel", uomTemplate);
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        if (objectKeyGlobal != "Bom") {
            var keyArray = objectKeyGlobal.split("__");
            bomNameValue = keyArray[0];
            bomRevisionvalue = keyArray[1];
            bomNameCombo.setValue(bomNameValue);
            bomRevisionCombo.setValue(bomRevisionvalue);
            try {
                bomNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                BomName: bomNameValue,
                BomRevision: parseInt(bomRevisionvalue)
            };
            try {
                bomRevisionCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
        }
      
        function createBomComponents() {
            bomNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    bomNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_107_BOM_BOMNAME_MAX_LENGTH) mbox("ERROR", "Bom Name", ValidationMessages.ATA_0017_BOMNAME_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        bomNameFlag = true;
                    }
                }
            });
            bomNameCombo.setTooltip("This field should  be either Alphabet or Numeric");
            bomNameCombo.setPlaceholder("Enter Bom Name");
            bomNameCombo.setEditable(true);
            bomNameComboLebel = new sap.ui.commons.Label({
                text    : "Select or Enter Bom Name:",
                required: true,
                labelFor: "bomNameCombo"
            });
            bomRevisionLabel = new sap.ui.commons.Label({
                text    : "Bom Revision:",
                required: true,
                labelFor: "bomRevisionCombo"
            });
          
            bomRevisionCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    bomRevisionFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Bom Revision", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_108_BOM_BOMREVISION_MAX_LENGTH) mbox("ERROR", "Bom Revision", ValidationMessages.ATA_0018_BOMREVISION_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Bom Revision", ValidationMessages.ATA_009_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Bom Revision", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bomRevisionFlag = true;
                    }
                }
            });
            bomRevisionCombo.setPlaceholder("Enter Bom Revision");
            bomRevisionCombo.setEditable(true);
            bomRevisionCombo.setTooltip("This field must be Numeric");
            bomSourceLabel = new sap.ui.commons.Label({
                text: "Bom Source:",
                labelFor: "bomSourceTF"
            });
         
            bomSourceTF = new sap.ui.commons.TextField({
                change: function() {
                    bomSourceFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_109_BOM_BOMSOURCE_MAX_LENGTH) mbox("ERROR", "Bom Source", ValidationMessages.ATA_0019_BOMSOURCE_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Bom Source", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Bom Source", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bomSourceFlag = true;
                    }
                }
            });
            bomSourceTF.setPlaceholder("Enter Bom Source");
            bomSourceTF.setTooltip("Thia field should be Alphabet or Numeric");
            batchQuantityLabel = new sap.ui.commons.Label({
                text: "Batch Quantity:",
                required: true,
                labelFor: "batchquantityTF"
            });
          
            batchQuantityTF = new sap.ui.commons.TextField({
                change: function() {
                    batchQuantityFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_109_BOM_BATCHQUANTITY_MAX_LENGTH) mbox("ERROR", "Batch Quantity", ValidationMessages.ATA_0019_BATCHQUANTITY_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Batch Quantity", ValidationMessages.ATA_009_NUMERIC);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter BatchSize Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        batchQuantityFlag = true;
                    }
                }
            });
            batchQuantityTF.setPlaceholder("Enter Batch Quantity");
            batchQuantityTF.setTooltip("This field should be Numeric");
            BatchSizeLabel = new sap.ui.commons.Label({
                text    : "BatchSize:",
                required: true,
                labelFor: "BatchSizeTF"
            });
            BatchSizeTF = new sap.ui.commons.TextField({
                change: function() {
                    BatchSizeFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_170_BOM_BatchSize_MAX_LENGTH) mbox("ERROR", "BatchSize", ValidationMessages.ATA_0094_BATCHSIZE_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "BatchSize", ValidationMessages.ATA_009_NUMERIC);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter BatchSize Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        BatchSizeFlag = true;
                    }
                }
            });
            BatchSizeTF.setPlaceholder("BatchSize");
            BatchSizeTF.setTooltip("This field must be numeric value");
            BatchSizeUomLabel = new sap.ui.commons.Label({
                text: "BatchSizeUom:",
                labelFor: "BatchSizeUomCombo"
            });
            BatchSizeUomCombo = new sap.ui.commons.DropdownBox({
            	change : function(){
            		var UomCombo=BatchSizeUomCombo.getValue();
            		if(UomCombo!="Select"){
            			BatchSizeUomCombo.setValueState(sap.ui.core.ValueState.Success);
            		return false;
            		}
            	}
            });
            
            BatchSizeUomCombo.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            batchUomLabel = new sap.ui.commons.Label({
                text    : "UOM:",
                labelFor: "uomTF"
            });
            bomUomCombo = new sap.ui.commons.DropdownBox({
            	change : function(){
            		var UOM=bomUomCombo.getValue();
            		if(UOM!="Select"){
            		bomUomCombo.setValueState(sap.ui.core.ValueState.Success);
            		return false;
            		}
            	}
            });
            
            
            
            bomUomCombo.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
           
            createBomButton = new sap.ui.commons.Button({
                text : "Add / Modify Bom",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createBom
            });
            
            deleteBomButton = new sap.ui.commons.Button({
                text : "Remove Bom",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteBom
            });
          					
            bomNameCombo.attachChange(function() {
                selectedBomName = bomNameCombo.getValue();
                selectedBomRevision = bomRevisionCombo.getValue();
                console.log("selectedCombo-" + selectedBomName);
                console.log("selectedBomRevision-" + selectedBomRevision);
                bomRevisionModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Bom";
                oAttributeMapData.Condition = [{
                    ColumnName: "BomName",
                    Value: selectedBomName
                }, {
                    ColumnName: "BomRevision",
                    Value: selectedBomRevision
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName    = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            console.log('bomRevisionModel-' + data);
                            bomRevisionModel.setData({
                                BomRevisionValues: data[0]
                            });
                            console.log('bomRevisionModel-' + bomRevisionModel.getJSON());
                            sap.ui.getCore().setModel(bomRevisionModel, "BomRevisionModel");
                            bomSourceTF.bindValue("BomRevisionModel>/BomRevisionValues/Source");
                            batchQuantityTF.bindValue("BomRevisionModel>/BomRevisionValues/BatchQuantity");
                            bomUomCombo.bindValue("BomRevisionModel>/BomRevisionValues/UOM");
                            BatchSizeTF.bindValue("BomRevisionModel>/BomRevisionValues/BatchSize");
                            BatchSizeUomCombo.bindValue("BomRevisionModel>/BomRevisionValues/BatchSizeUOM");
                        } else {
                            AAA();
                            bomUomCombo.setValue("Select");
                            BatchSizeUomCombo.setValue("Select");
                            console.log('bomRevisionModel-' + bomRevisionModel.getJSON());
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            });

            function AAA() {
                BatchSizeTF.setValue("");
                batchQuantityTF.setValue("");
                bomSourceTF.setValue("");
            }
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }
        function verifyInputField() {
            if (!bomNameFlag || bomNameCombo.getValue() == '') {
                bomNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!bomRevisionFlag || bomRevisionCombo.getValue() == '') {
                bomRevisionCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Bom Revision", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!batchQuantityFlag || batchQuantityTF.getValue().trim() == '') {
                batchQuantityTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Batch Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }else if(bomUomCombo.getValue()=="Select"){
            	bomUomCombo.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "UOM", "Please Select Valid UOM");
                return false;
            }else if (!BatchSizeFlag || BatchSizeTF.getValue().trim() == '') {
                BatchSizeTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Batch Size", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (bomUomCombo.getValue() == '') {
                bomUomCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "UOM", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            
            else if (!BatchSizeUomComboFlag|| BatchSizeUomCombo.getValue() == "Select") {
            	BatchSizeUomCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Batch Size Uom", "Please Select Valid Batch Size Uom");
                return false;
            }
            return true; 
        }
        function createBom() {
            var createJSONData = {};
            var data = {};
            var bomName = bomNameCombo.getValue().trim();
            var bomRevision = bomRevisionCombo.getValue();
            objectKeyGlobal = bomName + "__" + bomRevision;
            if (verifyInputField()) {
                data.BomName = bomName;
                data.BomRevision = parseInt(bomRevision);
                data.Source = bomSourceTF.getValue();
                data.BatchQuantity = parseInt(batchQuantityTF.getValue());
                data.BatchSize = parseInt(BatchSizeTF.getValue());
                data.BatchSizeUOM = BatchSizeUomCombo.getValue();
                data.UOM = bomUomCombo.getValue();
                createJSONData.EntityName = "Bom";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    BomName: bomName,
                    BomRevision: parseInt(bomRevision)
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success		: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        refreshBoms();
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
       
        function refreshBoms() {
            var viewData = {};
            viewData.EntityName = "Bom";
            viewData.Projection = {
                BomName    : true,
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
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(data) {
                    var bomModel = new sap.ui.model.json.JSONModel();
                    var modifiedBom = getEntityKey(data);
                    bomModel.setData({
                        bomRows: modifiedBom
                    });
                    sap.ui.getCore().setModel(bomModel, "bomModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
       
        function getEntityKey(data) {
            var resultArray = [];
            for (var index = 0; index < data.length; index++) {
                var result = "";
                for (var key in data[index]) {
                    if (result === "") result = result + data[index][key];
                    else result = result + "__" + data[index][key];
                }
                resultArray[index] = {
                    BomId: result
                };
            }
            return resultArray;
        }
     
        function deleteBom() {
            var deleteJSONData = {};
            var bomName     = bomNameCombo.getValue();
            var bomRevision = bomRevisionCombo.getValue();
            objectKeyGlobal = bomName + "__" + bomRevision;
            deleteJSONData.EntityName = "Bom";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                BomName: bomName,
                BomRevision: parseInt(bomRevision)
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName    = cdsName;
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(deleteJSONData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    refreshBoms();
                    bomRevisionCombo.setValue("");
                    bomSourceTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
       
        function setLayouts() {
            bomModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width      : '680px',
                columns    : 5,
                widths     : ['160px', '160px', '150px', '150px', '50px']
            });
            bomModificationLayout.createRow(bomNameComboLebel, bomNameCombo);
            bomModificationLayout.createRow(bomRevisionLabel, bomRevisionCombo);
            bomModificationLayout.createRow(batchQuantityLabel, batchQuantityTF);
            bomModificationLayout.createRow(batchUomLabel, bomUomCombo);
            bomModificationLayout.createRow(BatchSizeLabel, BatchSizeTF);
            bomModificationLayout.createRow(BatchSizeUomLabel, BatchSizeUomCombo);
            bomModificationLayout.createRow(bomSourceLabel, bomSourceTF);
            bomModificationLayout.createRow(createBomButton, deleteBomButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bomModificationLayout.createRow(serverResponseMLC);
        }
        return bomModificationLayout;
    }
});