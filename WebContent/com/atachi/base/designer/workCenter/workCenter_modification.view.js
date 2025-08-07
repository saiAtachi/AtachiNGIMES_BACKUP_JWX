sap.ui.jsview("com.atachi.base.designer.workCenter.workCenter_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.workCenter.workCenter_modification";
    },
    createContent: function(oController) {
        var workCenterNameCombo 		= null;
        var workCenterNameComboLebel 	= null;
        var workCenterDescLabel 		= null;
        var workCenterDescTF 			= null;
        var createWorkCenterButton 		= null;
        var deleteWorkCenterButton 		= null;
        workCenterNameFlag 				= true;
        workCenterDescTFFlag 			= true;
        createWorkCenterComponents();
        setLayouts();
        
        if (objectKeyGlobal != 'WorkCenter') {
            workCenterNameValue = objectKeyGlobal;
            workCenterNameCombo.setValue(workCenterNameValue);
            try {
                workCenterNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                WorkCenterName: objectKeyGlobal
            };
        }
        
        function createWorkCenterComponents() {
            workCenterNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                	
                    workCenterNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') {
                    	mbox("ERROR", "WorkCenter Name", ValidationMessages.ATA_0016_EMPTY);
                    	return false;
                    }else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) {
                    	mbox("ERROR", "WorkCenter Name", ValidationMessages.ATA_0112_WRKCNTRNAME_LEVEL_LENGTH_MAX_ERROR);
                    	return false;
                    } else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                    	mbox("ERROR", "WorkCenter Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    	return false;
                    }else if (currentValue.charAt("0") == " ") {
                    	mbox("ERROR", "WorkCenter Name", ValidationMessages.ATA_0016_EMPTY);
                    	return false;
                    } else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        workCenterNameFlag = true;
                        ServerResponse.setText("");
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            workCenterNameCombo.setPlaceholder("Enter WorkCenter Name");
            workCenterNameCombo.setTooltip("This field should be Alphabet");
            workCenterNameCombo.setEditable(true);
            workCenterNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctWorkCenter>WorkCenterName}"
            });
            
            workCenterNameComboLebel = new sap.ui.commons.Label({
                text: "WorkCenter Name:",
                required: true,
                labelFor: "workCenterNameCombo"
            });
            
            workCenterDescLabel = new sap.ui.commons.Label({
                text: "WorkCenter Desc:",
                labelFor: "workCenterDescTF"
            });
            
            workCenterDescTF = new sap.ui.commons.TextField({
                change: function() {
                    workCenterDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH)
                    	mbox("ERROR", "WorkCenter Description", ValidationMessages.ATA_0087_WORKCENTERDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "WorkCenter Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        workCenterDescTFFlag = true;
                    }
                }
            });
            workCenterDescTF.setPlaceholder("Enter WorkCenter Description");
            workCenterDescTF.setTooltip("This field must be Alpha Numeric");
            
            createWorkCenterButton = new sap.ui.commons.Button({
                text: "Add / Modify WorkCenter",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createWorkCenter
            });
            
            deleteWorkCenterButton = new sap.ui.commons.Button({
                text: "Remove WorkCenter",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteWorkCenter
            });
            
            // this function is use to attach selected workCenter name data.
            workCenterNameCombo.attachChange(function() {
            	
                selectedWorkCenterName = workCenterNameCombo.getValue();
                console.log("selectedCombo-" + selectedWorkCenterName);
                singleWorkCenterModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "WorkCenter";
                oAttributeMapData.Condition = [{
                    ColumnName: "WorkCenterName",
                    Value: selectedWorkCenterName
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
	                    complete: function(data) {
	                        sap.ui.core.BusyIndicator.hide();
	                    },
	                    success: function(data) {
	                        if (data != "") {
	                            console.log("data", data);
	                            singleWorkCenterModel.setData({
	                                onSelectComb: data[0]
	                            });
	                            sap.ui.getCore().setModel(singleWorkCenterModel, "onComboRows");
	                            workCenterDescTF.bindValue("onComboRows>/onSelectComb/WorkCenterDescription");
	                        } else {
	                            workCenterDescTF.setValue("");
	                        }
	                    },
	                    error: function(response) {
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
            if (!workCenterNameFlag || workCenterNameCombo.getValue() == '') {
                workCenterNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "WorkCenter Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!workCenterDescTFFlag) {
                workCenterDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        
        function createWorkCenter() {
            var createJSONData = {};
            var data = {};
            var workCenterName = workCenterNameCombo.getValue().trim();
            objectKeyGlobal = workCenterName;
           if (verifyInputField()) {
                data.WorkCenterName = workCenterName;
                data.WorkCenterDescription = workCenterDescTF.getValue();
                createJSONData.EntityName = "WorkCenter";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    WorkCenterName: workCenterName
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
	                    beforeSend	: function(data) { sap.ui.core.BusyIndicator.show(0);},
	                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
	                    success		: function(response) {
	                        console.log("Result==>", response);
	                        ServerResponse.setText(JSON.stringify(response));
	                        refreshWorkCenterNode();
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
        
        function deleteWorkCenter() {
            var deleteJSONData = {};
            var workCenterName = workCenterNameCombo.getValue();
            objectKeyGlobal = workCenterName;
            deleteJSONData.EntityName = "WorkCenter";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                WorkCenterName: workCenterName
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
	                    refreshWorkCenterNode();
	                    workCenterDescTF.setValue("");
	                },
	                error: function(response) {
	                    console.log("Request Failed==>", response);
	                    if (response.responseText.indexOf('<html>') == -1) 
	                    	ServerResponse.setText(JSON.stringify(response.responseText));
	                    else ServerResponse.setText("Invalid Service Name");
	                },
            });
        }
        
        function refreshWorkCenterNode() {
            var viewData = {};
            viewData.EntityName = "WorkCenter";
            viewData.Projection = {
                WorkCenterName: true
            };
            viewData.OrderBy = [{
                ColumnName: "WorkCenterName",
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
	                    var workCenterModel = new sap.ui.model.json.JSONModel();
	                    workCenterModel.setData({
	                        workCenterRows: response
	                    });
	                    sap.ui.getCore().setModel(workCenterModel, "workCenterModel");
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
            workCenterModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed	: true,
                width		: '680px',
                columns		: 5,
                widths		: ['200px', '200px', '150px', '110px', '10px']
            });
            
            workCenterModificationLayout.createRow(workCenterNameComboLebel, workCenterNameCombo);
            workCenterModificationLayout.createRow(workCenterDescLabel, workCenterDescTF);
            workCenterModificationLayout.createRow(createWorkCenterButton, deleteWorkCenterButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            workCenterModificationLayout.createRow(serverResponseMLC);
        }
        return workCenterModificationLayout;
    }
});