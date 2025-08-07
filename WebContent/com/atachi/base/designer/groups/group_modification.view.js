sap.ui.jsview("com.atachi.base.designer.groups.group_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.groups.group_modification";
    },
    createContent: function(oController) {
        var groupNameCombo = null;
        var groupNameComboLebel = null;
        var groupDescLabel = null;
        var groupDescTF = null;
        var createGroupButton = null;
        var deleteGroupButton = null;
        groupNameFlag = true;
        groupDescTFFlag = true;
        createGroupComponents();
        setLayouts();
        if (objectKeyGlobal != 'Groups') {
            groupNameValue = objectKeyGlobal;
            groupNameCombo.setValue(groupNameValue);
            try {
                groupNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                GroupName: objectKeyGlobal
            };
        }
        function createGroupComponents() {
            groupNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    groupNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Group Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_126_GRP_GROUP_NAME_MAX_LENGTH) mbox("ERROR", "Group Name", ValidationMessages.ATA_0038_GRP_NAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Group Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Group Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        groupNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            groupNameCombo.setPlaceholder("Enter  Group Name");
            groupNameCombo.setEditable(true);
            groupNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctGroup>GroupName}"
            });
            groupNameComboLebel = new sap.ui.commons.Label({
                text: "Group Name:",
                required: true,
                labelFor: "groupNameCombo"
            });
            groupDescLabel = new sap.ui.commons.Label({
                text: "Group Desc:",
                labelFor: "groupDescTF"
            });
            groupDescTF = new sap.ui.commons.TextField({
                change: function() {
                    groupDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_127_GRP_GROUP_DESC_MAX_LENGTH) mbox("ERROR", "Group Description", ValidationMessages.ATA_0039_GRP_DESC_LEVEL_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Group Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        groupDescTFFlag = true;
                    }
                }
            });
            groupDescTF.setPlaceholder("Enter Group Description");
            groupDescTF.setTooltip("This field must be Alpha Numeric");
            createGroupButton = new sap.ui.commons.Button({
                text: "Add / Modify Group",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createGroup
            });
            deleteGroupButton = new sap.ui.commons.Button({
                text: "Remove Group",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteGroup
            });
            groupNameCombo.attachChange(function() {
                selectedGroupName = groupNameCombo.getValue();
                console.log("selectedCombo-" + selectedGroupName);
                singleGroupModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Groups";
                oAttributeMapData.Condition = [{
                    ColumnName: "GroupName",
                    Value: selectedGroupName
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
                            singleGroupModel.setData({
                                groupValues: data[0]
                            });
                            console.log('singleGroupModel-' + singleGroupModel.getJSON());
                            sap.ui.getCore().setModel(singleGroupModel, "singleGroupModel");
                            groupDescTF.bindValue("singleGroupModel>/groupValues/GroupDescription");
                        } else {
                            groupDescTF.setValue("");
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
            if (!groupNameFlag || groupNameCombo.getValue() == '') {
                groupNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Group Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!groupDescTFFlag) {
                groupDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        function createGroup() {
            var createJSONData = {};
            var data = {};
            var groupName = groupNameCombo.getValue().trim();
            objectKeyGlobal = groupName;
            if (verifyInputField()) {
                data.GroupName = groupName;
                data.GroupDescription = groupDescTF.getValue();
                createJSONData.EntityName = "Groups";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    GroupName: groupName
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
                        refreshGroups();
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
        function deleteGroup() {
            var deleteJSONData = {};
            var groupName = groupNameCombo.getValue();
            objectKeyGlobal = groupName;
            deleteJSONData.EntityName = "Groups";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                GroupName: groupName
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
                    refreshGroups();
                    groupNameCombo.setValue("");
                    groupDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function refreshGroups() {
            var viewData = {};
            viewData.EntityName = "Groups";
            viewData.Projection = {
                GroupName: true
            };
            viewData.OrderBy = [{
                ColumnName: "GroupName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                    var groupModel = new sap.ui.model.json.JSONModel();
                    groupModel.setData({
                        groupRows: response
                    });
                    sap.ui.getCore().setModel(groupModel, "groupModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function createPanelAndView(panelDesc, viewName) {
            var panel = new sap.ui.commons.Panel();
            panel.setTitle(new sap.ui.core.Title({
                text: panelDesc
            }));
            var view = sap.ui.view({
                viewName: viewName,
                type: sap.ui.core.mvc.ViewType.JS
            });
            panel.removeAllContent();
            panel.addContent(view);
            return panel;
        }
        function setLayouts() {
            groupModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '150px', '150px', '50px']
            });
            groupModificationLayout.createRow(groupNameComboLebel, groupNameCombo);
            groupModificationLayout.createRow(groupDescLabel, groupDescTF);
            groupModificationLayout.createRow(createGroupButton, deleteGroupButton);
            listBoxPenal = createPanelAndView("Add Or Remove GroupMember", "com.atachi.base.designer.home.listbox");
            listBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            listBoxMLC.setColSpan(4);
            listBoxMLC.addContent(listBoxPenal);
            groupModificationLayout.createRow(listBoxMLC);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            groupModificationLayout.createRow(serverResponseMLC);
        }
        return groupModificationLayout;
    }
});