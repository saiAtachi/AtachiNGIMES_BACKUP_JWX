sap.ui.jsview("problem.base.designer.checkList.checkList_modification", {
    getControllerName: function() {
        return "problem.base.designer.checkList.checkList_modification";
    },
    createContent: function(oController) {
        var ServerResponse1 = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var checkListNameCombo = null;
        var checkListNameComboLebel = null;
        var checkListDatacollectionLabel = null;
        var checkListDatacollectionTF = null;
        var checkListDescLabel 		= null;
        var checkListDescTF 		= null;
        var checkListTypeLabel 		= null;
        var checkListTypeDropBox 	= null;
        var createcheckListButton 	= null;
        var deletecheckListButton 	= null;
        var CheckListItemNameTF 	= null;
        var CheckListItemNameTF1 	= null;
        var CheckListItemNameTF2 	= null;
        var CheckListItemNameTF3 	= null;
        var CheckListItemNameTF4 	= null;
        var CheckListItemNameTF5 	= null;
        var CheckListItemNameTF6 	= null;
        checkListNameFlag 			= true;
        checkListTFFlag 			= true;
        createCheckListComponents();
        var CheckListItemName = "";
        var singleCheckListItemModel = new sap.ui.model.json.JSONModel();
        if (objectKeyGlobal != 'checkList') {
            checkListNameValue = objectKeyGlobal;
            checkListNameCombo.setValue(checkListNameValue);
            try {
                checkListNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                CheckListName: checkListNameValue
            };
        }
        // this function is use to create components
        function createCheckListComponents() {
            checkListNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    checkListNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", "CheckList Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_145_CHECKLIST_NAME_MAX_LENGTH)
                    	mbox("ERROR", "CheckList Name", ValidationMessages.ATA_0057_CHECKLIST_NAME_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "CheckList Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        checkListNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "problem.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            checkListNameCombo.setPlaceholder("Enter CheckList Name");
            checkListNameCombo.setEditable(true);
            checkListNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctCheckList>CheckListName}"
            });
            checkListNameComboLebel = new sap.ui.commons.Label({
                text: "CheckList Name:",
                required: true,
                labelFor: "checkListNameCombo"
            });
            checkListDatacollectionLabel = new sap.ui.commons.Label({
                text: "CheckList Datacollection:",
                labelFor: "checkListDatacollectionTF"
            });
            // this variable is use to create text field for CheckList DataCollection.
            checkListDatacollectionTF = new sap.ui.commons.TextField({
                change: function() {
                    checkListTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_146_CHECKLIST_DATACOLLECTION_NAME_MAX_LENGTH) 
                    	mbox("ERROR", "CheckList DataCollection", ValidationMessages.ATA_0058_CHECKLIST_DATACOLLECTION_NAME_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
                    	mbox("ERROR", "CheckList DataCollection", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "CheckList DataCollection", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        checkListTFFlag = true;
                    }
                }
            });
            checkListDatacollectionTF.setPlaceholder("Enter CheckList DataCollection");
            checkListDatacollectionTF.setTooltip("This field must be Alpha Numeric");
            checkListDescLabel = new sap.ui.commons.Label({
                text: "CheckList Desc:",
                labelFor: "checkListDescTF"
            });
            checkListTypeLabel = new sap.ui.commons.Label({
                text: "CheckList Type:",
                required: true,
                labelFor: "checkListTypeDropBox"
            });
            checkListTypeDropBox = new sap.ui.commons.DropdownBox({});
            checkListTypeDropBox.setPlaceholder("Select Category");
            for (var index = 0; index < checkListType_Category.length; index++) {
                checkListTypeDropBox.addItem(new sap.ui.core.ListItem({
                    text: checkListType_Category[index]
                }));
            }
            // this variable is use to create text field for CheckList Description.
            checkListDescTF = new sap.ui.commons.TextField({
                change: function() {
                    checkListTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_147_CHECKLIST_DESC_MAX_LENGTH) mbox("ERROR", "CheckList Description", ValidationMessages.ATA_0059_CHECKLIST_DESC_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "CheckList Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        checkListTFFlag = true;
                    }
                }
            });
            checkListDescTF.setPlaceholder("Enter CheckList Description");
            checkListDescTF.setTooltip("This field must be Alpha Numeric");
            // Create App User button
            createcheckListButton = new sap.ui.commons.Button({
                text: "Add / Modify CheckList",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createCheckList
            });
            // Delete App User button
            deletecheckListButton = new sap.ui.commons.Button({
                text: "Remove CheckList",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteCheckList
            });
            addCheckListAttrButton = new sap.ui.commons.Button({
                text: "Add Attribute",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: addCheckListAttribute
            });
            deleteCheckListAttrButton = new sap.ui.commons.Button({
                text: "Delete Attribute",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteCheckListAttrData
            });
            // this variable is use to create table for check list.
            var oTable = sap.ui.getCore().getElementById('checkListtbl');
            if (oTable == null) {
                checkListItemTabel = new sap.ui.table.DataTable('checkListtbl', {
                    visibleRowCount: 6,
                    editable: true,
                    selectionMode: sap.ui.table.SelectionMode.Single,
                    navigationMode: sap.ui.table.NavigationMode.Paginator,
                    enableColumnReordering: true,
                });
                oControl = new sap.ui.commons.TextView().bindProperty("text", "CheckListItemName");
                checkListItemTabel.addColumn(new sap.ui.table.Column({
                    label: new sap.ui.commons.Label({
                        text: "CheckList Item Name"
                    }),
                    template: oControl,
                    sortProperty: "CheckListItemName",
                    filterProperty: "CheckListItemName",
                }));
            }
            saveCheckListAttrResponseTV = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
            // this function is use to load data into CheckList
            // name combo box.
            checkListNameCombo.attachChange(function() {
                selectedCheckListName = checkListNameCombo.getValue().trim();
                console.log("selectedCombo-" + selectedCheckListName);
                getCheckListItem();
                singleCheckListModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "CheckList";
                oAttributeMapData.Condition = [{
                    ColumnName: "CheckListName",
                    Value: selectedCheckListName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != "") {
                            singleCheckListModel.setData({
                                onSelectComb: data[0]
                            });
                            sap.ui.getCore().setModel(singleCheckListModel, "onComboRows");
                            checkListDatacollectionTF.bindValue("onComboRows>/onSelectComb/CheckListDataCollection");
                            checkListDescTF.bindValue("onComboRows>/onSelectComb/CheckListDescription");
                            checkListTypeDropBox.bindValue("onComboRows>/onSelectComb/CheckListType");
                            if (data[0].ModificationAllowed === "FALSE") {
                                addCheckListAttrButton.setEnabled(false);
                                deleteCheckListAttrButton.setEnabled(false);
                            }
                            getCheckListItem();
                            console.log('Values binded');
                        } else {
                            checkListDatacollectionTF.setValue("");
                            checkListDescTF.setValue("");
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
        // this function is use to verify input field
        function verifyInputField() {
            if (!checkListNameFlag || checkListNameCombo.getValue() == '') {
                checkListNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "CheckList Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!checkListTFFlag) {
                checkListDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create and modify CheckList
        function createCheckList() {
            var createJSONData = {};
            var data = {};
            var checkListName = checkListNameCombo.getValue().trim();
            objectKeyGlobal = checkListName;
            if (verifyInputField()) {
                data.CheckListName = checkListName;
                data.CheckListDataCollection = checkListDatacollectionTF.getValue();
                data.CheckListDescription = checkListDescTF.getValue();
                data.CheckListType = checkListTypeDropBox.getValue();
               
                createJSONData.EntityName = "CheckList";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    CheckListName: checkListName
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        console.log("Result==>", data);
                        ServerResponse.setText(data);
                        refreshCheckListNode();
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
        // this function is use to delete CheckList
        function deleteCheckList() {
            var deleteJSONData = {};
            var checkListName = checkListNameCombo.getValue();
            if (checkListName != "") {
                objectKeyGlobal = checkListName;
                deleteJSONData.EntityName = "CheckList";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    CheckListName: checkListName
                };
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshCheckListNode();
                        checkListNameCombo.setValue("");
                        checkListDatacollectionTF.setValue("");
                        checkListDescTF.setValue("");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Checklist Name Is Empty");
            }
        }
        // this function is use to setting check list attribute field empty.
        function addCheckListAttribute() {
            checkListAttrDialog.open();
            ServerResponse1.setText("");
            CheckListItemNameTF.setValue("");
            CheckListItemNameTF1.setValue("");
            CheckListItemNameTF2.setValue("");
            CheckListItemNameTF3.setValue("");
            CheckListItemNameTF4.setValue("");
            CheckListItemNameTF5.setValue("");
            CheckListItemNameTF6.setValue("");
        }
        checkListItemTabel.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            CheckListItemName = singleCheckListItemModel.getProperty("CheckListItemName", selectedRow);
            console.log("CheckListItemName", CheckListItemName);
        });
        // this function is use to delete check list attribute data.
        function deleteCheckListAttrData() {
            if (CheckListItemName != "") {
                var deleteJSONData = {};
                var checkListName = checkListNameCombo.getValue();
                objectKeyGlobal = checkListName;
                deleteJSONData.EntityName = "CheckListItems";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    CheckListItemName: CheckListItemName,
                    CheckListName: checkListName
                };
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        getCheckListItem();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Select Checklist Item Name From Below Table");
            }
        }
        // this function is use to refresh check list node.
        function refreshCheckListNode() {
            var viewData = {};
            viewData.EntityName = "CheckList";
            viewData.Projection = {
                CheckListName: true
            };
            viewData.OrderBy = [{
                ColumnName: "CheckListName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    var checkListModel = new sap.ui.model.json.JSONModel();
                    checkListModel.setData({
                        checkListRows: response
                    });
                    sap.ui.getCore().setModel(checkListModel, "checkListModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        checkListAttrDialog = new sap.ui.commons.Dialog();
        checkListAttrDialog.setKeepInWindow(true);
        checkListAttrDialog.setTitle("Insert Check List Items");
        checkListAttrDialog.setWidth("400px");
        checkListAttrDialog.setHeight("350px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        checkListAttrDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            press: closeDialog
        });
        checkListAttrDialog.addButton(buttonClose);
        checkListAttrDialog.setDefaultButton(buttonClose);
        checkListItemNameLabel = new sap.ui.commons.Label({
            text: "CheckList ItemName:",
            labelFor: " CheckListItemNameTF"
        });
        var checkListTFFlag1 = true;
        CheckListItemNameTF = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF.setTooltip("This field should be String");
        console.log("sa", CheckListItemNameTF.getValue());
        checkListItemNameLabel1 = new sap.ui.commons.Label({
            text: "CheckList ItemName1:",
            labelFor: " CheckListItemNameTF1"
        });
        CheckListItemNameTF1 = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF1.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF1.setTooltip("This field should be String");
        checkListItemNameLabel2 = new sap.ui.commons.Label({
            text: "CheckList ItemName2:",
            labelFor: " CheckListItemNameTF2"
        });
        CheckListItemNameTF2 = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF2.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF2.setTooltip("This field should be String");
        checkListItemNameLabel3 = new sap.ui.commons.Label({
            text: "CheckList ItemName3:",
            labelFor: " CheckListItemNameTF3"
        });
        CheckListItemNameTF3 = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF3.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF3.setTooltip("This field should be String");
        checkListItemNameLabel4 = new sap.ui.commons.Label({
            text: "CheckList ItemName4:",
            labelFor: " CheckListItemNameTF4"
        });
        CheckListItemNameTF4 = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF4.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF4.setTooltip("This field should be String");
        checkListItemNameLabel5 = new sap.ui.commons.Label({
            text: "CheckList ItemName5:",
            labelFor: " CheckListItemNameTF5"
        });
        CheckListItemNameTF5 = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF5.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF5.setTooltip("This field should be String");
        checkListItemNameLabel6 = new sap.ui.commons.Label({
            text: "CheckList ItemName6:",
            labelFor: " CheckListItemNameTF6"
        });
        CheckListItemNameTF6 = new sap.ui.commons.TextField({
            change: function() {
                checkListTFFlag1 = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Description", "This field must be Alpha Numeric with punction !");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    checkListTFFlag1 = true;
                }
            }
        });
        CheckListItemNameTF6.setPlaceholder("Enter CheckList ItemName");
        CheckListItemNameTF6.setTooltip("This field should be String");
        checkListItemNameLabel7 = new sap.ui.commons.Label({
            text: "CheckList ItemName:",
            labelFor: " CheckListItemNameTF7"
        });
        
        var saveCheckListItemDataButton = new sap.ui.commons.Button({
            text: "Save",
            press: saveCheckListItemData
        });
        
        // this is use to set layout of checklist attribute items
        var checkListAttrItemLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '300px',
            columns: 3,
            widths: ['140px', '150px', '40px']
        });
        checkListAttrDialog.addContent(checkListAttrItemLayout);
        checkListAttrItemLayout.createRow(checkListItemNameLabel, CheckListItemNameTF);
        checkListAttrItemLayout.createRow(checkListItemNameLabel1, CheckListItemNameTF1);
        checkListAttrItemLayout.createRow(checkListItemNameLabel2, CheckListItemNameTF2);
        checkListAttrItemLayout.createRow(checkListItemNameLabel3, CheckListItemNameTF3);
        checkListAttrItemLayout.createRow(checkListItemNameLabel4, CheckListItemNameTF4);
        checkListAttrItemLayout.createRow(checkListItemNameLabel5, CheckListItemNameTF5);
        checkListAttrItemLayout.createRow(checkListItemNameLabel6, CheckListItemNameTF6);
        checkListAttrItemLayout.createRow(saveCheckListItemDataButton);
        checkListAttrItemLayout.createRow(ServerResponse1);
        var checkListMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        checkListMLC.setColSpan(3);
        checkListMLC.addContent(saveCheckListAttrResponseTV);
        checkListAttrItemLayout.createRow(checkListMLC);
        
        // this function is use to verify input fields of check list attributes.
        function verifyAttibuteField() {
            if (CheckListItemNameTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF.getValue() != "") {
                if (!CheckListItemNameTF.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            } else if (CheckListItemNameTF1.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF1.getValue() != "") {
                if (!CheckListItemNameTF1.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            } else if (CheckListItemNameTF2.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF2.getValue() != "") {
                if (!CheckListItemNameTF2.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            } else if (CheckListItemNameTF3.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF3.getValue() != "") {
                if (!CheckListItemNameTF3.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            } else if (CheckListItemNameTF4.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF4.getValue() != "") {
                if (!CheckListItemNameTF4.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            } else if (CheckListItemNameTF5.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF5.getValue() != "") {
                if (!CheckListItemNameTF5.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            } else if (CheckListItemNameTF6.getValue().charAt("0") == " ") {
                mbox("ERROR", "CheckList", "Field Should not be Empty");
                return false;
            } else if (CheckListItemNameTF6.getValue() != "") {
                if (!CheckListItemNameTF6.getValue().match(ValidationRegex.ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION)) {
                    mbox("ERROR", "CheckList Attribute", "Field Should be AlphaNumeric");
                    return false;
                }
                return true;
            }
            return true;
        }
        // this function is use to save check list attribute data.
        function saveCheckListItemData() {
            if (verifyAttibuteField()) {
                var cA = [];
                cA[cA.length] = CheckListItemNameTF.getValue();
                cA[cA.length] = CheckListItemNameTF1.getValue();
                cA[cA.length] = CheckListItemNameTF2.getValue();
                cA[cA.length] = CheckListItemNameTF3.getValue();
                cA[cA.length] = CheckListItemNameTF4.getValue();
                cA[cA.length] = CheckListItemNameTF5.getValue();
                cA[cA.length] = CheckListItemNameTF6.getValue();
                var checkListArray = [];
                console.log("21", cA);
                console.log(cA.length);
                for (var index = 0; index < cA.length; index++) {
                    if (cA[index] != "" && cA[index] != null) {
                        checkListArray[checkListArray.length] = cA[index];
                        console.log("console", cA[index]);
                        var createJSONData = {};
                        var data = {};
                        var checkListName = checkListNameCombo.getValue();
                        objectKeyGlobal = checkListName;
                        if (verifyInputField()) {
                            
                            data.CheckListName = checkListName;
                            data.CheckListItemName = cA[index];
                            createJSONData.EntityName = "CheckListItems";
                            createJSONData.SessionUser = sessionUserId;
                            createJSONData.JSONEntityData = data;
                            createJSONData.KeyData = {
                                CheckListItemName: cA[index],
                                CheckListName: checkListName
                            };
                            ENTITY_BASED_KEY = createJSONData.KeyData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName    = cdsName;
                            
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/AddOrUpdateCheckListItemService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(response) {
                                    console.log("Result==>", response);
                                    ServerResponse.setText(JSON.stringify(response));
                                    getCheckListItem();
                                    checkListAttrDialog.close();
                                },
                                error: function(response) {
                                    console.log("Request Failed==>1", response);
                                    if (response.responseText.indexOf('<html>') == -1) {
                                        ServerResponse1.setText(JSON.stringify(response.responseText));
                                    } else ServerResponse.setText("Invalid Service Name");
                                },
                            });
                        } else {
                            ServerResponse1.setText("Please correct the input fields.");
                        }
                    } else {
                        ServerResponse1.setText("Please Enter the any one input field !");
                    }
                }
            }
        }
        // this function is use to get selected check list attribute data and load into attribute table
        function getCheckListItem() {
            var checkListMapCols = null;
       
            selectedCheckListName = checkListNameCombo.getValue();
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "CheckListItems";
            oAttributeMapData.Condition = [{
                ColumnName: "CheckListName",
                Value: selectedCheckListName
            }];
            oAttributeMapData.Projection = {
                CheckListItemName: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;

            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    singleCheckListItemModel.setData({
                        unitRows: data
                    });
                    checkListItemTabel.setModel(singleCheckListItemModel);
                    checkListItemTabel.bindRows("/unitRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var panel = new sap.ui.commons.Panel({
            text: "Add/Remove CheckList Attributes"
        });
        panel.removeAllContent();
        
        checkListModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '650px',
            columns: 5,
            widths: ['220px', '220px', '150px', '110px', '10px']
        });
        checkListModificationLayout.createRow(checkListNameComboLebel, checkListNameCombo);
        checkListModificationLayout.createRow(checkListDatacollectionLabel, checkListDatacollectionTF);
        checkListModificationLayout.createRow(checkListDescLabel, checkListDescTF);
        checkListModificationLayout.createRow(checkListTypeLabel, checkListTypeDropBox);
        checkListModificationLayout.createRow(createcheckListButton, deletecheckListButton);
        var checkListItemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '650px',
            columns: 3,
            widths: ['200px', '200px', '400px']
        });
        checkListItemLayout.createRow(addCheckListAttrButton, deleteCheckListAttrButton);
        var attrTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        attrTableMLC.setColSpan(4);
        attrTableMLC.addContent(checkListItemTabel);
        checkListItemLayout.createRow(attrTableMLC);
        panel.addContent(checkListItemLayout);
        var attrPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        attrPanelMLC.setColSpan(5);
        attrPanelMLC.addContent(panel);
        checkListModificationLayout.createRow(attrPanelMLC);
      
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(ServerResponse);
        checkListModificationLayout.createRow(serverResponseMLC);
        return checkListModificationLayout;
    }
});