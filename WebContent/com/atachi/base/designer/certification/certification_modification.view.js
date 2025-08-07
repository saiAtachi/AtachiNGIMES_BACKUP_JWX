sap.ui.jsview("com.atachi.base.designer.certification.certification_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.certification.certification_modification";
    },
    createContent: function(oController) {
        var certificationNameCombo 		= null;
        var certificationNameComboLebel = null;
        var certificationDescLabel 		= null;
        var certificationDescTF 		= null;
        var createCertificationButton 	= null;
        var deleteCertificationButton 	= null;
        certificationNameFlag 			= true;
        certificationDescTFFlag 		= true;
        createCertificationComponents();
        setLayouts();
        if (objectKeyGlobal != 'Certification') {
            certificationNameValue = objectKeyGlobal;
            certificationNameCombo.setValue(certificationNameValue);
            try {
                certificationNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                CertificationName: objectKeyGlobal
            };
        }
       
        function createCertificationComponents() {
            certificationNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    certificationNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Certification Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Certification Name", ValidationMessages.ATA_0102_CERTIFICTNNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Certification Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Certification Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        certificationNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type    : sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            certificationNameCombo.setPlaceholder("Enter Certification Name");
            certificationNameCombo.setTooltip("This field should be Alphabet");
            certificationNameCombo.setEditable(true);
            certificationNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctCertification>CertificationName}"
            });
            certificationNameComboLebel = new sap.ui.commons.Label({
                text    : "Certification Name:",
                required: true,
                labelFor: "certificationNameCombo"
            });
            certificationDescLabel = new sap.ui.commons.Label({
                text    : "Certification Desc:",
                labelFor: "certificationDescTF"
            });
           
            certificationDescTF = new sap.ui.commons.TextField({
                change: function() {
                    certificationDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Certification Description", ValidationMessages.ATA_0077_CERTIDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Certification Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        certificationDescTFFlag = true;
                    }
                }
            });
            certificationDescTF.setPlaceholder("Enter Certification Description");
            certificationDescTF.setTooltip("This field must be Alpha Numeric");          
            createCertificationButton = new sap.ui.commons.Button({
                text : "Add / Modify Certification",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createCertification
            });
            deleteCertificationButton = new sap.ui.commons.Button({
                text : "Remove Certification",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteCertification
            });
            certificationNameCombo.attachChange(function() {
                selectedCertificationName = certificationNameCombo.getValue();
                console.log("selectedCombo-" + selectedCertificationName);
                singleCertificationModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Certification";
                oAttributeMapData.Condition = [{
                    ColumnName: "CertificationName",
                    Value     : selectedCertificationName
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
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != "") {
                            singleCertificationModel.setData({
                                certificationValues: data[0]
                            });
                            console.log('singleCertificationModel-' + singleCertificationModel.getJSON());
                            sap.ui.getCore().setModel(singleCertificationModel, "singleCertificationModel");
                            certificationDescTF.bindValue("singleCertificationModel>/certificationValues/CertificationDescription");
                        } else {
                            certificationDescTF.setValue("");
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
        
        function verifyInputField() {
            if (!certificationNameFlag || certificationNameCombo.getValue() == '') {
                certificationNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Certification Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!certificationDescTFFlag) {
                certificationDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
       
        function createCertification() {
            var createJSONData = {};
            var data = {};
            var certificationName = certificationNameCombo.getValue().trim();
            objectKeyGlobal       = certificationName;
            if (verifyInputField()) {
                data.CertificationName = certificationName;
                data.CertificationDescription = certificationDescTF.getValue();
                createJSONData.EntityName = "Certification";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    CertificationName: certificationName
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
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshCertification();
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
       
        function deleteCertification() {
            var deleteJSONData         = {};
            var certificationName      = certificationNameCombo.getValue();
            objectKeyGlobal            = certificationName;
            deleteJSONData.EntityName  = "Certification";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                CertificationName: certificationName
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName    = cdsName;
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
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
                    refreshCertification();
                    certificationNameCombo.setValue("");
                    certificationDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function refreshCertification() {
            var viewData        = {};
            viewData.EntityName = "Certification";
            viewData.Projection = {
                CertificationName: true
            };
            viewData.OrderBy = [{
                ColumnName: "CertificationName",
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
                success		: function(response) {
                    console.log("Result==>", response);
                    var certificationModel = new sap.ui.model.json.JSONModel();
                    certificationModel.setData({
                        certificationRows: response
                    });
                    sap.ui.getCore().setModel(certificationModel, "certificationModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
       
        function setLayouts() {
            certificationModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width  : '680px',
                columns: 5,
                widths : ['200px', '200px', '150px', '110px', '10px']
            });
            certificationModificationLayout.createRow(certificationNameComboLebel, certificationNameCombo);
            certificationModificationLayout.createRow(certificationDescLabel, certificationDescTF);
            certificationModificationLayout.createRow(createCertificationButton, deleteCertificationButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            certificationModificationLayout.createRow(serverResponseMLC);
        }
        return certificationModificationLayout;
    }
});