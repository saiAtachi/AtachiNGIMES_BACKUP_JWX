sap.ui.jsview("com.atachi.base.designer.DesignerHierarchy.designerHierarchy_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.DesignerHierarchy.designerHierarchy_modification";
    },
    createContent: function(oController) {
        var hierarchyNameCombo = null;
        var hierarchyNameComboLebel = null;
        var hierarchyDescLabel = null;
        var hierarchyDescTF = null;
        var nodeKeyLabel = null;
        var nodeKeyTF = null;
        var ParentLabel = null;
        var ParentTF = null;
        var NameLabel = null;
        var NameTF = null;
        var LevelLabel = null;
        var LevelTF = null;
        var createdesignerHierarchyButton = null;
        var deletedesignerHierarchyButton = null;
        var hirarchyTypeDropDownLabel = null;
        var hirarchyTypeListBox = null;
        var hirarchyTypeDropDown = null;
        designerHierarchyNameFlag = true;
        hierarchyDescTFFlag = true;
        createdesignerHierarchyComponents();
        setLayouts();
        if (objectKeyGlobal != 'DesignerHierarchy') {
            designerHierarchyNameValue = objectKeyGlobal;
            hierarchyNameCombo.setValue(designerHierarchyNameValue);
            try {
                hierarchyNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                designerHierarchyName: objectKeyGlobal
            };
        }
        // this function is use to create designerHierarchy components.
        function createdesignerHierarchyComponents() {
            hierarchyNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    designerHierarchyNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "DesignerHierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_135_WORKFLOW_WKFW_NAME_MAX_LENGTH) mbox("ERROR", "DesignerHierarchy Name", ValidationMessages.ATA_0114_HRCYNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "DesignerHierarchy Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "DesignerHierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        designerHierarchyNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            hierarchyNameCombo.setPlaceholder("Enter DesignerHierarchy Name");
            hierarchyNameCombo.setTooltip("This field must be Alpha Numeric");
            hierarchyNameCombo.setEditable(true);
            hierarchyNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctdesignerHierarchy>DesignerHierarchyName}"
            });
            // this variable is use to create label for designerHierarchy Name.
            hierarchyNameComboLebel = new sap.ui.commons.Label({
                text: "Hierarchy Name:",
                required: true,
                labelFor: "HierarchyNameCombo"
            });
            // this variable is use to create label for designerHierarchy Description.
            hierarchyDescLabel = new sap.ui.commons.Label({
                text: "Hierarchy Desc:",
                labelFor: "HierarchyDescTF"
            });
            hirarchyTypeDropDownLabel = new sap.ui.commons.Label({
                text: "Hierarchy Type:",
                required: true,
                labelFor: "hirarchyTypeDropDown"
            });
            hirarchyTypeListBox = new sap.ui.commons.ListBox({
                items: [
                    new sap.ui.core.ListItem({
                        text: "Select"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Equipments"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Application Users"
                    })
                ]
            });
            hirarchyTypeDropDown = new sap.ui.commons.DropdownBox({
                tooltip: "Please Select Hierarchy Type.",
                displaySecondaryValues: false,
                "association:listBox": hirarchyTypeListBox,
                change : function(){
                	var hirarchyTypeDrop=hirarchyTypeDropDown.getValue();
                	if(hirarchyTypeDrop!="Select"){
                		hirarchyTypeDropDown.setValueState(sap.ui.core.ValueState.Success);
                		return true;
                	}
                }
            });
            
            
            
            nodeKeyLabel = new sap.ui.commons.Label({
                text: "Node Key",
                labelFor: "nodeKeyTF"
            });
            nodeKeyTF = new sap.ui.commons.TextField({
                change: function() {
                    
                }
            });
            nodeKeyTF.setPlaceholder("Enter NodeKey");
            //nodeKeyTF.setTooltip("This field must be Alpha Numeric");
            ParentLabel = new sap.ui.commons.Label({
                text: "Parent:",
                labelFor: "ParentTF"
            });
            ParentTF = new sap.ui.commons.TextField({
                change: function() {
                    
                }
            });
            ParentTF.setPlaceholder("Enter Parent");
            NameLabel = new sap.ui.commons.Label({
                text: "Name:",
                labelFor: "NameTF"
            });
            NameTF = new sap.ui.commons.TextField({
                change: function() {
                    
                }
            });
            NameTF.setPlaceholder("Enter Parent");
            LevelLabel = new sap.ui.commons.Label({
                text: "Level:",
                labelFor: "LevelTF"
            });
            LevelTF = new sap.ui.commons.TextField({
                change: function() {
                   
                }
            });
            LevelTF.setPlaceholder("Enter Parent");
            
            // this variable is use to create text field for WorkFlow description.
            hierarchyDescTF = new sap.ui.commons.TextField({
                change: function() {
                    hierarchyDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Hierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_136_WORKFLOW_WKFW_DESC_MAX_LENGTH) mbox("ERROR", "Hierarchy Name", ValidationMessages.ATA_0048_WORKFLOW_DESC_MAX_ERROR);
                   
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Hierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        hierarchyDescTFFlag = true;
                    }
                }
            });
            hierarchyDescTF.setPlaceholder("Enter DesignerHierarchy Description");
            hierarchyDescTF.setTooltip("This field must be Alpha Numeric");
            // Create or modify WorkFlow button ( Change here)
            createdesignerHierarchyButton = new sap.ui.commons.Button({
                text: "Add / Modify Hierarchy",
                style: sap.ui.commons.ButtonStyle.Accept,
              
                press: function() {
                    var hirarchy = hirarchyTypeDropDown.getValue();
                    var HierarchyName=hierarchyNameCombo.getValue();
                    
                    if(HierarchyName.trim()==''){
                    	hierarchyNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    	mbox("ERROR", "Hierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                    	return false;
                    }else if(HierarchyName.length > ValidationLimits.ATA_136_WORKFLOW_WKFW_DESC_MAX_LENGTH){
                    	hierarchyNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    	mbox("ERROR", "Hierarchy Name", ValidationMessages.ATA_0048_WORKFLOW_DESC_MAX_ERROR);
                    	return false;
                    }else if(HierarchyName.charAt("0") == " "){
                    	hierarchyNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    	mbox("ERROR", "Hierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                    	return false;
                    	
                    }else if (hirarchy.trim() == "Select") {
                    	hirarchyTypeDropDown.setValueState(sap.ui.core.ValueState.Error);
                        mbox("ERROR", "Hierarchy Type ", "Please Select The Hierarchy Type");
                        return false;
                    } else {
                        createdesignerHierarchy();
                    }
                }
            });
            // Delete designerHierarchy button
            deletedesignerHierarchyButton = new sap.ui.commons.Button({
                text: "Remove Hierarchy",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deletedesignerHierarchy
            });
            // Editor designerHierarchy button
            designerHierarchyEditorButton = new sap.ui.commons.Button({
                text: "Hierarchy Editor",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: opendesignerHierarchyEditor
            });
            // Editor designerHierarchy button
            designerHierarchyEditorButton1 = new sap.ui.commons.Button({
                text: "DesignerHierarchy Editor1",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: opendesignerHierarchyEditor1
            });
            // this function is use to attach data into work flow name combo box.
            hierarchyNameCombo.attachChange(function() {
                selecteddesignerHierarchyName = hierarchyNameCombo.getValue();
                console.log("selectedCombo-" + selecteddesignerHierarchyName);
                initializeDialogBox();
                initializeDialogBox1();
                setDialogComponents();
                setDialogComponents1();
                singledesignerHierarchyModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "DesignerHierarchy";
                oAttributeMapData.Condition = [{
                    ColumnName: "DesignerHierarchyName",
                    Value: selecteddesignerHierarchyName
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
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            singledesignerHierarchyModel.setData({
                                designerHierarchyValues: data[0]
                            });
                            console.log('singledesignerHierarchyModel-' + singledesignerHierarchyModel.getJSON());
                            sap.ui.getCore().setModel(singledesignerHierarchyModel, "singledesignerHierarchyModel");
                            hierarchyDescTF.bindValue("singledesignerHierarchyModel>/designerHierarchyValues/DesignerHierarchyDescription");
                            hirarchyTypeDropDown.bindValue("singledesignerHierarchyModel>/designerHierarchyValues/DesignerHierarchyType");
                            if (data[0].ModificationAllowed === "FALSE") {
                                designerHierarchyEditorButton.detachPress(opendesignerHierarchyEditor);
                                designerHierarchyEditorButton.attachPress(opendesignerHierarchyEditor1);
                            }
                        } else {
                            hierarchyDescTF.setValue("");
                            hirarchyTypeDropDown.setValue("Select");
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
        initializeDialogBox();
        initializeDialogBox1();
        setDialogComponents1();

        function opendesignerHierarchyEditor() {
            console.log('hirarchyTypeDropDown.getValue(): ', hirarchyTypeDropDown.getValue());
            console.log('hirarchyTypeDropDown.getValue() 123: ', hirarchyTypeDropDown.getValue());
            setDialogComponents();
            editorDialog.open();
        }

        function opendesignerHierarchyEditor1() {
            editorDialog1.open();
        }
        // this function is use to initialize DialogBox.
        function initializeDialogBox() {
            editorDialog = new sap.ui.commons.Dialog();
            editorDialog.setKeepInWindow(true);
            editorDialog.setModal(false);
            editorDialog.setResizable(true);
            editorDialog.setTitle("DesignerHierarchy Editor [ " + hierarchyNameCombo.getValue() + " ] ");
            editorDialog.setWidth("98%");
            editorDialog.setHeight("98%");
            editorDialog.setModal(true);
            editorDialog.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });
            var buttonMinimise = new sap.ui.commons.Button({
                text: "Minimise",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: minimiseDialog
            });
            editorDialog.addButton(buttonMinimise);
            var buttonMaximise = new sap.ui.commons.Button({
                text: "Maximise",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: maximiseDialog
            });
            editorDialog.addButton(buttonMaximise);
            editorDialog.addButton(buttonClose);
            editorDialog.setDefaultButton(buttonClose);
        }
        // this function is use to initialize DialogBox.
        function initializeDialogBox1() {
            editorDialog1 = new sap.ui.commons.Dialog();
            editorDialog1.setKeepInWindow(true);
            editorDialog1.setModal(false);
            editorDialog1.setResizable(true);
            editorDialog1.setTitle("DesignerHierarchy Editor [ " + hierarchyNameCombo.getValue() + " ] - Testing");
            editorDialog1.setWidth("98%");
            editorDialog1.setHeight("98%");
            editorDialog1.setModal(true);
            editorDialog1.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog1
            });
            
            editorDialog1.addButton(buttonClose);
            editorDialog1.setDefaultButton(buttonClose);
        }
        // this function is use to close Dialog box.
        function closeDialog(oControlEvent) {
            if (confirm("Save Objects before closing DesignerHierarchy Editor.")) {
                oControlEvent.getSource().getParent().close();
            }
        }

        function closeDialog1(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        // this function is use to minimise Dialog.
        function minimiseDialog(oControlEvent) {
            editorDialog.setWidth("20%");
            editorDialog.setHeight("20%");
        }

        function minimiseDialog1(oControlEvent) {
            editorDialog1.setWidth("20%");
            editorDialog1.setHeight("20%");
        }
        // this function is use to maximise Dialog.
        function maximiseDialog(oControlEvent) {
            editorDialog.setWidth("98%");
            editorDialog.setHeight("98%");
        }

        function maximiseDialog1(oControlEvent) {
            editorDialog1.setWidth("98%");
            editorDialog1.setHeight("98%");
        }
        // this function is use to set designerHierarchy dailog components. 
        function setDialogComponents() {
           
            editorDialog.removeAllContent();
            var editorHTML = new sap.ui.core.HTML({
                content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/designer/DesignerHierarchy/DHhierarchy.html?HierarchyName=' + hierarchyNameCombo.getValue() + '&HierarchyTypeName=' + hirarchyTypeDropDown.getValue() + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
            });
            editorDialog.addContent(editorHTML);
            console.log('Editor created and placed');
        }

        function setDialogComponents1() {
            editorDialog1.removeAllContent();
           
            var editorHTML1 = new sap.ui.core.HTML({
                content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/designer/DesignerHierarchy/dom1.html?DesignerHierarchyName=' + hierarchyNameCombo.getValue() + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
            });
            editorDialog1.addContent(editorHTML1);
            console.log('Editor created and placed');
        }
        // this function is use verify input field 
        function verifyInputField() {
            if (!designerHierarchyNameFlag || hierarchyNameCombo.getValue() == '') {
                hierarchyNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "DesignerHierarchy Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!hierarchyDescTFFlag) {
                hierarchyDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create or modify work flow
        function createdesignerHierarchy() {
            var createJSONData = {};
            var data = {};
            var hirarky = hierarchyNameCombo.getValue().trim();
           
            objectKeyGlobal = hirarky;
            console.log('hirarky: ', hirarky);
            console.log('hirarchyTypeDropDown.getValue() 123: ', hirarchyTypeDropDown.getValue());
            //if (verifyInputField()){
            if (true) {
                
                data.DesignerHierarchyName = hirarky;
                data.DesignerHierarchyDescription = hierarchyDescTF.getValue();
                data.DesignerHierarchyType = hirarchyTypeDropDown.getValue();
               
                createJSONData.EntityName = "DesignerHierarchy";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    DesignerHierarchyName: hirarky
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;

                $.ajax({
                    type: "POST",
                  
                    url			: "/"+schemaPackName+"/xsds/designer/SaveHierarchy.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                       
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshdesignerHierarchy();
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
        // this function is use to delete work flow
        function deletedesignerHierarchy() {
            var deleteJSONData = {};
            var DesignerHierarchyName = hierarchyNameCombo.getValue();
            objectKeyGlobal = DesignerHierarchyName;
            deleteJSONData.EntityName = "DesignerHierarchy";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                DesignerHierarchyName: DesignerHierarchyName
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
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                   
                    var viewFilterData = {};
                    viewFilterData.EntityName = "designerHierarchyDetails";
                    viewFilterData.Condition = [{
                        ColumnName: "DesignerHierarchyName",
                        Value: DesignerHierarchyName
                    }];
                    viewFilterData.Projection = {
                        SourceOperationName: true,
                        TargetOperationName: true
                    };
                    viewFilterData.schemaName = schemaPackName;
                    viewFilterData.cdsName = cdsName;

                    $.ajax({
                        type		: "POST",
                        url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType	: "application/json",
                        data		: JSON.stringify(viewFilterData),
                        dataType	: "json",
                        beforeSend	: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            for (var i = 0; i < data.length; i++) {
                                var deleteJSONData = {};
                                var DesignerHierarchyName = hierarchyNameCombo.getValue();
                                objectKeyGlobal = DesignerHierarchyName;
                                deleteJSONData.EntityName = "designerHierarchyDetails";
                                deleteJSONData.SessionUser = sessionUserId;
                                deleteJSONData.KeyData = {
                                    DesignerHierarchyName: DesignerHierarchyName,
                                    SourceOperationName: data[i].SourceOperationName,
                                    TargetOperationName: data[i].TargetOperationName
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
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(response) {
                                        ServerResponse.setText(JSON.stringify(response));
                                    }
                                });
                            }
                        }
                    });
                   
                    var viewData = {};
                    viewData.EntityName = "designerHierarchyStep";
                    viewData.Condition = [{
                        ColumnName: "designerHierarchyNameParam.DesignerHierarchyName",
                        Value: DesignerHierarchyName
                    }];
                    viewData.Projection = {
                        designerHierarchyId: true
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName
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
                        success: function(data) {
                            for (var i = 0; i < data.length; i++) {
                                var deleteJSONData = {};
                                var DesignerHierarchyName = hierarchyNameCombo.getValue();
                                objectKeyGlobal = DesignerHierarchyName;
                                deleteJSONData.EntityName = "designerHierarchyStep";
                                deleteJSONData.SessionUser = sessionUserId;
                                deleteJSONData.KeyData = {
                                    designerHierarchyId: data[i].designerHierarchyId
                                };
                                deleteJSONData.schemaName = schemaPackName;
                                deleteJSONData.cdsName = cdsName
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
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(response) {
                                       
                                        ServerResponse.setText(JSON.stringify(response));
                                       
                                        hierarchyNameCombo.setValue("");
                                        hierarchyDescTF.setValue("");
                                       
                                    }
                                });
                            }
                        }
                    });
                    refreshdesignerHierarchy();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //this function is use to refresh Work flow
        function refreshdesignerHierarchy() {
            var viewData = {};
            viewData.EntityName = "DesignerHierarchy";
            viewData.Projection = {
                DesignerHierarchyName: true
            };
            viewData.OrderBy = [{
                ColumnName: "DesignerHierarchyName",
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
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    var designerHierarchyModel = new sap.ui.model.json.JSONModel();
                    designerHierarchyModel.setData({
                        designerHierarchyRows: response
                    });
                    sap.ui.getCore().setModel(designerHierarchyModel, "designerHierarchyModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of work flow ui
        function setLayouts() {
            hierarchyModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '150px', '150px', '50px']
            });
            hierarchyModificationLayout.createRow(hierarchyNameComboLebel, hierarchyNameCombo);
            hierarchyModificationLayout.createRow(hierarchyDescLabel, hierarchyDescTF);
          
            hierarchyModificationLayout.createRow(hirarchyTypeDropDownLabel, hirarchyTypeDropDown);
           
            hierarchyModificationLayout.createRow(createdesignerHierarchyButton, deletedesignerHierarchyButton, designerHierarchyEditorButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            hierarchyModificationLayout.createRow(serverResponseMLC);
            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC1.setColSpan(4);
        }
        return hierarchyModificationLayout;
    }
});