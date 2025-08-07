sap.ui.jsview("com.atachi.base.designer.pageDetails.pageDetails_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.pageDetails.pageDetails_modification";
    },
    createContent: function(oController) {
        var pageDetailsNameCombo 		= null;
        var pageDetailsNameComboLabel 	= null;
        var pageDetailsDescLabel 		= null;
        var pageDetailsDescTF 			= null;
        var pageDetailsCategoryLabel 	= null;
        var pageDetailsCategoryCombo 	= null;
        var pageDetailsURLLabel 		= null;
        var pageDetailsURLTF 			= null;
        var pageDetailsTitleLabel 		= null;
        var pageDetailsTitleTF 			= null;
        var createPageDetailsButton 	= null;
        var deletePageDetailsButton 	= null;
        pageDetailsNameFlag 			= true;
        pageDetailsDescTFFlag	 		= true;
        pageDetailsURLTFFlag 			= true;
        pageDetailsTitleTFFlag 			= true;
        pageDetailsCategoryComboFlag 	= true;
        createPageDetailsComponents();
        setLayouts();
        if (objectKeyGlobal != 'PageDetails') {
            pageDetailsNameValue = objectKeyGlobal;
            pageDetailsNameCombo.setValue(pageDetailsNameValue);
            try {
                pageDetailsNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                PageDetailsName: objectKeyGlobal
            };
        }
        function createPageDetailsComponents() {
            pageDetailsNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    pageDetailsNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", "PageDetails Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_150_PAGE_DETAILS_NAME_MAX_LENGTH) mbox("ERROR", "PageDetails Name", ValidationMessages.ATA_0063_PAGEDETAILS_NAME_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "PageDetails Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "PageDetails Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        pageDetailsNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            pageDetailsNameCombo.setPlaceholder("Enter PageDetails Name");
            pageDetailsNameCombo.setTooltip("This field should be Alphabet");
            pageDetailsNameCombo.setEditable(true);
            pageDetailsNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctPageDetails>PageDetailsName}"
            });
            pageDetailsNameComboLabel = new sap.ui.commons.Label({
                text: "PageDetails Name:",
                required: true,
                labelFor: "pageDetailsNameCombo"
            });
            pageDetailsCategoryLabel = new sap.ui.commons.Label({
                text: "Category:",
                labelFor: "pageDetailsCategoryCombo"
            });
            pageDetailsCategoryCombo = new sap.ui.commons.DropdownBox({
                items: [new sap.ui.core.ListItem({
                    text: "Shop Floor"
                }), new sap.ui.core.ListItem({
                    text: "Analytics"
                }), new sap.ui.core.ListItem({
                    text: "Mobile"
                }), new sap.ui.core.ListItem({
                    text: "Designer"
                }), new sap.ui.core.ListItem({
                    text: "ERP"
                })],
                change: function() {
                    pageDetailsCategoryComboFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
                    	mbox("ERROR", "Category", ValidationMessages.ATA_0010_ALPHABETS);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        pageDetailsCategoryComboFlag = true;
                    }
                }
            });
            pageDetailsCategoryCombo.setPlaceholder("Enter Category");
            pageDetailsCategoryCombo.setTooltip("This field must be Alphabet");
            pageDetailsDescLabel = new sap.ui.commons.Label({
                text: "PageDetails Desc:",
                labelFor: "pageDetailsDescTF"
            });
            pageDetailsDescTF = new sap.ui.commons.TextField({
                change: function() {
                    pageDetailsDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_151_PAGE_DETAILS_DESC_MAX_LENGTH) mbox("ERROR", "PageDetails Description", ValidationMessages.ATA_0064_PAGEDETAILS_DESC_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "PageDetails Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        pageDetailsDescTFFlag = true;
                    }
                }
            });
            pageDetailsDescTF.setPlaceholder("Enter PageDetails Description");
            pageDetailsDescTF.setTooltip("This field must be Alphabet");
            pageDetailsURLLabel = new sap.ui.commons.Label({
                text: "URL:",
                labelFor: "URLTF"
            });
            pageDetailsURLTF = new sap.ui.commons.TextField({
                change: function() {
                    pageDetailsURLTFFLAG = false;
                    var currentValue = this.getValue();
                    if (currentValue == '') this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_149_PAGE_DETAILS_URL_MAX_LENGTH) mbox("ERROR", "URL", ValidationMessages.ATA_0062_PAGEDETAILS_URL_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "URL", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        pageDetailsURLTFFLAG = true;
                    }
                }
            });
            pageDetailsURLTF.setPlaceholder("Enter URL");
            pageDetailsURLTF.setTooltip("This field must be Alpha Numeric");
            pageDetailsTitleLabel = new sap.ui.commons.Label({
                text: "Title:",
                labelFor: "TitleTF"
            });
            pageDetailsTitleTF = new sap.ui.commons.TextField({
                change: function() {
                    pageDetailsTitleTFFLAG = false;
                    var currentValue = this.getValue();
                    if (currentValue == '') this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_152_PAGE_DETAILS_TITLE_MAX_LENGTH) 
                    	mbox("ERROR", "Title", ValidationMessages.ATA_0065_PAGEDETAILS_TITLE_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "Title", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "Title", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        pageDetailsTitleTFFLAG = true;
                    }
                }
            });
            pageDetailsTitleTF.setPlaceholder("Enter URL");
            pageDetailsTitleTF.setTooltip("This field must be Alpha Numeric");
            createPageDetailsButton = new sap.ui.commons.Button({
                text: "Add / Modify PageDetails",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createPageDetails
            });
            deletePageDetailsButton = new sap.ui.commons.Button({
                text: "Remove PageDetails",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deletePageDetails
            });
            pageDetailsNameCombo.attachChange(function() {
                selectedPageDetailsName = pageDetailsNameCombo.getValue();
                console.log("selectedCombo-" + selectedPageDetailsName);
                singlePageDetailsModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "PageDetails";
                oAttributeMapData.Condition = [{
                    ColumnName: "PageDetailsName",
                    Value: selectedPageDetailsName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;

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
                    success		: function(data) {
                        if (data != "") {
                            singlePageDetailsModel.setData({
                                onSelectComb: data[0]
                            });
                            sap.ui.getCore().setModel(singlePageDetailsModel, "onComboRows");
                            pageDetailsDescTF.bindValue("onComboRows>/onSelectComb/PageDetailsDescription");
                            pageDetailsCategoryCombo.bindValue("onComboRows>/onSelectComb/Category");
                            pageDetailsURLTF.bindValue("onComboRows>/onSelectComb/URL");
                            pageDetailsTitleTF.bindValue("onComboRows>/onSelectComb/Title");
                        } else {
                            pageDetailsDescTF.setValue("");
                            pageDetailsCategoryCombo.setValue("");
                            pageDetailsURLTF.setValue("");
                            pageDetailsTitleTF.setValue("");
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
            if (!pageDetailsNameFlag || pageDetailsNameCombo.getValue() == '') {
                pageDetailsNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "PageDetails Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!pageDetailsDescTFFlag) {
                pageDetailsDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!pageDetailsURLTFFlag) {
                pageDetailsURLTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!pageDetailsTitleTFFlag) {
                pageDetailsTitleTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!pageDetailsCategoryComboFlag) {
                pageDetailsCategoryCombo.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (pageDetailsURLTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "Page Details", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (pageDetailsTitleTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "Title", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        function createPageDetails() {
            var createJSONData = {};
            var data = {};
            var pageDetailsName = pageDetailsNameCombo.getValue().trim();
            objectKeyGlobal = pageDetailsName;
            if (verifyInputField()) {
                data.PageDetailsName = pageDetailsName;
                data.PageDetailsDescription = pageDetailsDescTF.getValue();
                data.Category = pageDetailsCategoryCombo.getValue();
                data.URL = pageDetailsURLTF.getValue();
                data.Title = pageDetailsTitleTF.getValue();
                createJSONData.EntityName = "PageDetails";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    PageDetailsName: pageDetailsName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;

                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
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
                        ServerResponse.setText(JSON.stringify(response));
                        refreshPageDetailsNode();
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
        function deletePageDetails() {
            var deleteJSONData = {};
            var pageDetailsName = pageDetailsNameCombo.getValue();
            objectKeyGlobal = pageDetailsName;
            deleteJSONData.EntityName = "PageDetails";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                PageDetailsName: pageDetailsName
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;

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
                    refreshPageDetailsNode();
                    pageDetailsDescTF.setValue("");
                    pageDetailsURLTF.setValue("");
                    pageDetailsTitleTF.setValue("");
                    pageDetailsCategoryCombo.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else 
                    	ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function refreshPageDetailsNode() {
            var viewData = {};
            viewData.EntityName = "PageDetails";
            viewData.Projection = {
                PageDetailsName: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            viewData.OrderBy = [{
                ColumnName: "PageDetailsName",
                Desc: false
            }];
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    var pageDetailsModel = new sap.ui.model.json.JSONModel();
                    pageDetailsModel.setData({
                        pageDetailsRows: response
                    });
                    sap.ui.getCore().setModel(pageDetailsModel, "pageDetailsModel");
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
            pageDetailsModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            pageDetailsModificationLayout.createRow(pageDetailsNameComboLabel, pageDetailsNameCombo);
            pageDetailsModificationLayout.createRow(pageDetailsDescLabel, pageDetailsDescTF);
            pageDetailsModificationLayout.createRow(pageDetailsCategoryLabel, pageDetailsCategoryCombo);
            pageDetailsModificationLayout.createRow(pageDetailsURLLabel, pageDetailsURLTF);
            pageDetailsModificationLayout.createRow(pageDetailsTitleLabel, pageDetailsTitleTF);
            pageDetailsModificationLayout.createRow(createPageDetailsButton, deletePageDetailsButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            pageDetailsModificationLayout.createRow(serverResponseMLC);
        }
        return pageDetailsModificationLayout;
    }
});