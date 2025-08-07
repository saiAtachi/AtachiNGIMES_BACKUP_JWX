var schemaName = "";
var cdsName = "";
function compareJSONObjects(obj1, obj2) {
	var result = "";

	for ( var key in obj1) {
		if (obj2[key] != obj1[key])
			result = result + key + ' modified from ' + obj2[key] + ' to '
					+ obj1[key] + ', ';

	}
	return result;
}

/*function getEntityKey(obj1) {
	var result = "";

	for ( var key in obj1) {
		if(result === "")
			result = result + obj1[key];
		else
			result = result +"__"+obj1[key];

	}
	return result;
}
*/

function logModelTransaction(actionName,oJSONEntityData,changeDesc,entityName,entityKey,sessionUser)
{
	var oJSONTranData={};
	oJSONTranData.MethodName=actionName;
	oJSONTranData.TransactionName=actionName;
	oJSONTranData.TransactionTime=new Date();
	oJSONTranData.InputParameters=JSON.stringify(oJSONEntityData);
	oJSONTranData.ChangedBy=sessionUser;
	oJSONTranData.ChangeDescription=changeDesc;
	oJSONTranData.EntityName=entityName;
	oJSONTranData.EntityKey=entityKey;
	
	var ModelTransaction = XSDS
	.$importEntity(
			schemaName,
			cdsName+"ModelTransaction",
			{
				TransactionId : {
					$key : "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
				}
			});
	var modelTransObject=new ModelTransaction(oJSONTranData);
	modelTransObject.$save();
	return modelTransObject;
}

var responseBody = null;

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;


try {

	var body = $.request.body;
	if (body !== undefined) {
		var viewData        = JSON.parse(body.asString());
		var sEntityName     = viewData.EntityName;
		var keyData         = viewData.KeyData;
		var prevData        = viewData.PrevKey;
		var sessionUser		= viewData.SessionUser;
		var oEntity         = null;
		var currentoEntity  = null;
		var attributSetObject = null; 
		var oModelTran        = null;
		schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
		
        
        var AttributeSetObject 	 = XSDS.$importEntity(schemaName,cdsName+"AttributeSet");
        var CheckListItemsObject = XSDS.$importEntity(schemaName,cdsName+"CheckListItems");
        var DataCollectionSetAttributeObject = XSDS.$importEntity(schemaName,cdsName+"DataCollectionSetAttribute");

        var pdsAttributeObject = XSDS.$importEntity(schemaName,cdsName+"ProcessDataSetAttribute");
        var pdsQCAttributeObject = XSDS.$importEntity(schemaName,cdsName+"ProcessDataSetQCAttribute");
        var ycrAttributeObject = XSDS.$importEntity(schemaName,cdsName+"YCRAttribute");
        var ycrQCAttributeObject = XSDS.$importEntity(schemaName,cdsName+"YCRQCAttribute");

        var lccAttributeObject = XSDS.$importEntity(schemaName,cdsName+"LineClearanceCheckAttribute");

        
		
		if(sEntityName=="BomItem")
		{
			var WorkflowObject = XSDS.$importEntity(schemaName, cdsName
					+ "Workflow", {}, {
				$schemaName : schemaName
			});
			var PartObject = XSDS.$importEntity(schemaName, cdsName
					+"Part", {}, {
				$schemaName : schemaName
			});
			var BomObject = XSDS.$importEntity(schemaName, cdsName
					+ "Bom", {}, {
				$schemaName : schemaName
			});
			
			var WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName
					+ "WorkflowStep", {}, {
				$schemaName : schemaName
			});
			
		}
		if(sEntityName=="PbomItem")
		{
			var WorkflowObject = XSDS.$importEntity(schemaName, cdsName
					+ "Workflow", {}, {
				$schemaName : schemaName
			});
			var PackingMaterialObject = XSDS.$importEntity(schemaName, cdsName
					+"PackingMaterial", {}, {
				$schemaName : schemaName
			});
			var SecondPackingMaterialObject = XSDS.$importEntity(schemaName, cdsName
					+"SecondaryPackingMaterial", {}, {
				$schemaName : schemaName
			});
			var BomObject = XSDS.$importEntity(schemaName, cdsName
					+ "Pbom", {}, {
				$schemaName : schemaName
			});
			
			var WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName
					+ "WorkflowStep", {}, {
				$schemaName : schemaName
			});
			
		}
		if (sEntityName !== undefined && sEntityName !== null
				&& sEntityName !== "") {
			var EntityObject = XSDS.$importEntity(schemaName, cdsName
					+ sEntityName, {}, {
				$schemaName : schemaName
			});
			
			if (EntityObject !== undefined && EntityObject !== null) {
				switch(sEntityName)
				{
				case "ApplicationUser":
				{
					currentoEntity = EntityObject.$find({UserId:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({UserId:prevData});
						 if(oEntity !== null) {
							oEntity.UserId        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM_"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Bom":
				{
					  //  viewFilterData = keyData.BomName;
					    
					var partValue 	  = keyData.split("__");
					var partValuePrev = prevData.split("__");
					currentoEntity 	  = EntityObject.$find({BomName:partValue[0],BomRevision:parseInt(partValue[1])});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({BomName:partValuePrev[0],BomRevision:parseInt(partValuePrev[1])});
						 if(oEntity !== null) {
							 	oEntity.BomName      = partValue[0];
								oEntity.BomRevision  = parseInt(partValue[1]);
								var newentity         = new EntityObject(oEntity);
								var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
								if(attributSetObject!=null)
								{
									var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
								    if(newattributSetObject!=null)
								    {
								    	newattributSetObject.$discard();	
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    } else
								    {
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    	
								    }
								    	
								}
								var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
								newentity.ModelTransactions  = oModelTran;
								newentity.$save();
								
								$.response.status = $.net.http.CREATED;
								$.response.setBody(JSON.stringify("Object Created Successfully"));
							} else {
								$.response.status = $.net.http.BAD_REQUEST;
								$.response.setBody(JSON.stringify("Not Exist"));
			
							}
						}
						 else {
								$.response.status = $.net.http.BAD_REQUEST;
								$.response.setBody(JSON.stringify("Entity Value Already Exist"));
						}
						break;
				}
				case "BomItem":
				{
					   // viewFilterData = keyData.BomItemName;
					
					
					    var currentoEntity = EntityObject.$find({BomItemName:keyData});
						if(currentoEntity===null)
						{
						     oEntity 	   = EntityObject.$find({BomItemName:prevData});
							 if(oEntity !== null) {
								//oEntity.BomItemName        = keyData;
								var newentity={};
								newentity.BomItemName      = keyData;
								newentity.BomKey 		   = BomObject.$get({BomName:oEntity.BomKey.BomName,BomRevision:oEntity.BomKey.BomRevision});
								newentity.PartKey 		   = PartObject.$get({PartName:oEntity.PartKey.PartName,PartRevision:oEntity.PartKey.PartRevision});
								newentity.AlternatePartKey= PartObject.$get({PartName:oEntity.PartKey.PartName,PartRevision:oEntity.PartKey.PartRevision});
								newentity.WorkflowKey 	  	= WorkflowObject.$get({WorkflowName:oEntity.WorkflowKey.WorkflowName});
								newentity.WorkflowStepKey 	= WorkflowStepObject.$get({WorkflowId:oEntity.WorkflowStepKey.WorkflowId});
								
								newentity.PlannedQty       = oEntity.PlannedQty;
								newentity.Sequence 	       = oEntity.Sequence;
								newentity.Level            = oEntity.Level;
								var newentity1             = new EntityObject(newentity);
								var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
								if(attributSetObject!=null)
								{
									var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
								    if(newattributSetObject!=null)
								    {
								    	newattributSetObject.$discard();	
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    } else
								    {
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    	
								    }
								    	
								}
								var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
								newentity1.ModelTransactions  = oModelTran;
								newentity1.$save();
								
								$.response.status = $.net.http.CREATED;
								$.response.setBody(JSON.stringify("Object Created Successfully"));
							} else {
								$.response.status = $.net.http.BAD_REQUEST;
								$.response.setBody(JSON.stringify("Not Exist"));
			
							}
						}
						else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Pbom":
				{
					  //  viewFilterData = keyData.BomName;
					    
					var partValue 	  = keyData.split("__");
					var partValuePrev = prevData.split("__");
					currentoEntity 	  = EntityObject.$find({PbomName:partValue[0],PbomRevision:parseInt(partValue[1])});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PbomName:partValuePrev[0],PbomRevision:parseInt(partValuePrev[1])});
						 if(oEntity !== null) {
							 	oEntity.PbomName      = partValue[0];
								oEntity.PbomRevision  = parseInt(partValue[1]);
								var newentity         = new EntityObject(oEntity);
								var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
								if(attributSetObject!=null)
								{
									var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
								    if(newattributSetObject!=null)
								    {
								    	newattributSetObject.$discard();	
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    } else
								    {
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    	
								    }
								    	
								}
								var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
								newentity.ModelTransactions  = oModelTran;
								newentity.$save();
								
								$.response.status = $.net.http.CREATED;
								$.response.setBody(JSON.stringify("Object Created Successfully"));
							} else {
								$.response.status = $.net.http.BAD_REQUEST;
								$.response.setBody(JSON.stringify("Not Exist"));
			
							}
						}
						 else {
								$.response.status = $.net.http.BAD_REQUEST;
								$.response.setBody(JSON.stringify("Entity Value Already Exist"));
						}
						break;
				}
				case "PbomItem":
				{
					   // viewFilterData = keyData.BomItemName;
					
					
					    var currentoEntity = EntityObject.$find({PbomItemName:keyData});
						if(currentoEntity===null)
						{
						     oEntity 	   = EntityObject.$find({PbomItemName:prevData});
							 if(oEntity !== null) {
								//oEntity.BomItemName        = keyData;
								var newentity={};
								newentity.PbomItemName      = keyData;
								newentity.PbomKey 		   = BomObject.$get({PbomName:oEntity.PbomKey.PbomName,PbomRevision:oEntity.PbomKey.PbomRevision});
								newentity.PartKey 		   = PackingMaterialObject.$get({PackingMaterialName:oEntity.PartKey.PackingMaterialName});
								newentity.SecondaryPartKey = SecondPackingMaterialObject.$get({SecondaryPackingMaterialName:oEntity.SecondaryPartKey.SecondaryPackingMaterialName});
								newentity.WorkflowKey 	  	= WorkflowObject.$get({WorkflowName:oEntity.WorkflowKey.WorkflowName});
								newentity.WorkflowStepKey 	= WorkflowStepObject.$get({WorkflowId:oEntity.WorkflowStepKey.WorkflowId});
								
								newentity.PlannedQty       = oEntity.PlannedQty;
								newentity.Sequence 	       = oEntity.Sequence;
								newentity.Level            = oEntity.Level;
								var newentity1             = new EntityObject(newentity);
								var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
								if(attributSetObject!=null)
								{
									var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
								    if(newattributSetObject!=null)
								    {
								    	newattributSetObject.$discard();	
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    } else
								    {
								    	attributSetObject.EntityKey     = keyData;
								    	attributSetObject.EntityName    = sEntityName;
										var newattributSetObject        = new AttributeSetObject(attributSetObject);
										newattributSetObject.$save();
										newentity.AttributeSetColumn 	= newattributSetObject;
								    	
								    }
								    	
								}
								var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
								newentity1.ModelTransactions  = oModelTran;
								newentity1.$save();
								
								$.response.status = $.net.http.CREATED;
								$.response.setBody(JSON.stringify("Object Created Successfully"));
							} else {
								$.response.status = $.net.http.BAD_REQUEST;
								$.response.setBody(JSON.stringify("Not Exist"));
			
							}
						}
						else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Configuration":
				{
					//viewFilterData = keyData.ConfigurationName;
					
					currentoEntity = EntityObject.$find({ConfigurationName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({ConfigurationName:prevData});
						 if(oEntity !== null) {
							oEntity.ConfigurationName        = keyData;
							oEntity.ConfigurationStatus      = "FALSE";
							oEntity.EnforceCertification     = "FALSE";
							oEntity.ESignature				 = "FALSE";
							oEntity.NCR 					 = "FALSE";
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Certification":
				{
					//viewFilterData = keyData.CertificationName;
					
					currentoEntity = EntityObject.$find({CertificationName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({CertificationName:prevData});
						 if(oEntity !== null) {
							oEntity.CertificationName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "CheckList":
				{
					//viewFilterData = keyData.CheckListName;
					/*select 
					"CheckListName",
					"CheckListItemName"
					 from schemaName.""+schemaName+"::cdsName+"CheckListItems"*/	
					currentoEntity = EntityObject.$find({CheckListName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({CheckListName:prevData});
						 if(oEntity !== null) {
							oEntity.CheckListName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
				
								var checklistItems = CheckListItemsObject.$findAll({CheckListName:prevData});
							if(checklistItems!=null)
							{
								for (var indexOut = 0; indexOut < checklistItems.length; indexOut++) {
									var checklist={};
									checklist.CheckListName = keyData;
									checklist.CheckListItemName = checklistItems[indexOut].CheckListItemName;
									var checklistItemsObject     = new CheckListItemsObject(checklist);
									checklistItemsObject.$save();
								}
								
								
							}
						
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				case "Customer":
				{
					//viewFilterData = keyData.CustomerName;
					
					currentoEntity = EntityObject.$find({CustomerName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({CustomerName:prevData});
						 if(oEntity !== null) {
							oEntity.CustomerName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				case "Manufacturer":
				{
					//viewFilterData = keyData.ManufacturerName;
					
					currentoEntity = EntityObject.$find({ManufacturerName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({ManufacturerName:prevData});
						 if(oEntity !== null) {
							oEntity.ManufacturerName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				
				case "Supplier":
				{
					//viewFilterData = keyData.SupplierName;
					
					currentoEntity = EntityObject.$find({SupplierName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({SupplierName:prevData});
						 if(oEntity !== null) {
							oEntity.SupplierName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				case "Transporter":
				{
					//viewFilterData = keyData.TransporterName;
					
					currentoEntity = EntityObject.$find({TransporterName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({TransporterName:prevData});
						 if(oEntity !== null) {
							oEntity.TransporterName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				
				case "DataCollectionSet":
				{
					//viewFilterData = keyData.DcsName;
										currentoEntity = EntityObject.$find({DcsName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({DcsName:prevData});
						 if(oEntity !== null) {
							oEntity.DcsName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var dataCollectionobject = DataCollectionSetAttributeObject.$findAll({DcsName:prevData});
							if(dataCollectionobject!=null)
							{
								for (var indexOut = 0; indexOut < dataCollectionobject.length; indexOut++) {
									var dcsList={};
									dcsList.DcsName = keyData;
									dcsList.AttributeName = dataCollectionobject[indexOut].AttributeName;
									dcsList.AttributeType = dataCollectionobject[indexOut].AttributeType;
									dcsList.Length = dataCollectionobject[indexOut].Length;
									dcsList.Precision = dataCollectionobject[indexOut].Precision;
									dcsList.LowerLimit = dataCollectionobject[indexOut].LowerLimit;
									dcsList.UpperLimit = dataCollectionobject[indexOut].UpperLimit;
									dcsList.DefaultValue = dataCollectionobject[indexOut].DefaultValue;
								
	
							var newdataCollectionobjectObject    	= new DataCollectionSetAttributeObject(dcsList);
								newdataCollectionobjectObject.$save();
								
							}
								}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				
				case "ProcessDataSet":
				{
					//viewFilterData = keyData.DcsName;
					currentoEntity = EntityObject.$find({PdsName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PdsName:prevData});
						 if(oEntity !== null) {
							oEntity.PdsName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var pdsobject = pdsAttributeObject.$findAll({PdsName:prevData});
							if(pdsobject!=null)
							{
								for (var indexOut = 0; indexOut < pdsobject.length; indexOut++) {
						
			
									var pdsList={};
									pdsList.PdsName = keyData;
									pdsList.AttributeName = pdsobject[indexOut].AttributeName;
									pdsList.AttributeType = pdsobject[indexOut].AttributeType;
									pdsList.IsHeaderText=pdsobject[indexOut].IsHeaderText;
									pdsList.Length = pdsobject[indexOut].Length;
									pdsList.Precision = pdsobject[indexOut].Precision;
									pdsList.LowerLimit = pdsobject[indexOut].LowerLimit;
									pdsList.UpperLimit = pdsobject[indexOut].UpperLimit;
									pdsList.DefaultValue = pdsobject[indexOut].DefaultValue;
									pdsList.PDSSet = pdsobject[indexOut].PDSSet;
									pdsList.ProcessStep = pdsobject[indexOut].ProcessStep;
	
							var newpdsobjectObject    	= new pdsAttributeObject(pdsList);
								newpdsobjectObject.$save();
								
							}
								}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "ProcessDataSetQC":
				{
					//viewFilterData = keyData.DcsName;
					currentoEntity = EntityObject.$find({PdsName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PdsName:prevData});
						 if(oEntity !== null) {
							oEntity.PdsName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var pdsobject = pdsQCAttributeObject.$findAll({PdsName:prevData});
							if(pdsobject!=null)
							{
								for (var indexOut = 0; indexOut < pdsobject.length; indexOut++) {
						
			
									var pdsList={};
									pdsList.PdsName = keyData;
									pdsList.AttributeName = pdsobject[indexOut].AttributeName;
									pdsList.AttributeType = pdsobject[indexOut].AttributeType;
									pdsList.IsHeaderText=pdsobject[indexOut].IsHeaderText;
									pdsList.Length = pdsobject[indexOut].Length;
									pdsList.Precision = pdsobject[indexOut].Precision;
									pdsList.LowerLimit = pdsobject[indexOut].LowerLimit;
									pdsList.UpperLimit = pdsobject[indexOut].UpperLimit;
									pdsList.DefaultValue = pdsobject[indexOut].DefaultValue;
									pdsList.PDSSet = pdsobject[indexOut].PDSSet;
									pdsList.ProcessStep = pdsobject[indexOut].ProcessStep;
	
							var newpdsobjectObject    	= new pdsQCAttributeObject(pdsList);
								newpdsobjectObject.$save();
								
							}
								}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "PackingMaterial":
				{
					//viewFilterData = keyData.OperationName;
					
					currentoEntity = EntityObject.$find({PackingMaterialName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PackingMaterialName:prevData});
						 if(oEntity !== null) {
							oEntity.PackingMaterialName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				
				
				case "LineClearanceCheck":
				{
					//viewFilterData = keyData.DcsName;
										currentoEntity = EntityObject.$find({LccName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({LccName:prevData});
						 if(oEntity !== null) {
							oEntity.LccName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var lccobject =lccAttributeObject.$findAll({LccName:prevData});
							if(lccobject!=null)
							{
								for (var indexOut = 0; indexOut < lccobject.length; indexOut++) {
									var lccList={};
									
																	
									lccList.LccName = keyData;
									lccList.AttributeName = lccobject[indexOut].AttributeName;
									lccList.AttributeType = lccobject[indexOut].AttributeType;
									lccList.IsHeaderText = lccobject[indexOut].IsHeaderText;
									lccList.Length = lccobject[indexOut].Length;
									lccList.Precision = lccobject[indexOut].Precision;
									lccList.LowerLimit = lccobject[indexOut].LowerLimit;
									lccList.UpperLimit = lccobject[indexOut].UpperLimit;
									lccList.DefaultValue = lccobject[indexOut].DefaultValue;
									lccList.LCCSet = lccobject[indexOut].LCCSet;
									lccList.ProcessStep = lccobject[indexOut].ProcessStep;
								
	
							var newpdsobjectObject    	= new lccAttributeObject(lccList);
								newpdsobjectObject.$save();
								
							}
								}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				
				
				case "YCR":
				{
					//viewFilterData = keyData.DcsName;
										currentoEntity = EntityObject.$find({YcrName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({YcrName:prevData});
						 if(oEntity !== null) {
							oEntity.YcrName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var ycrobject = ycrAttributeObject.$findAll({YcrName:prevData});
							if(ycrobject!=null)
							{
								for (var indexOut = 0; indexOut < ycrobject.length; indexOut++) {
									var ycrList={};
									
									 									
									ycrList.YcrName = keyData;
									ycrList.AttributeName = ycrobject[indexOut].AttributeName;
									ycrList.AttributeType = ycrobject[indexOut].AttributeType;
									ycrList.IsCalculatedValue = ycrobject[indexOut].IsCalculatedValue;
									ycrList.Formula = ycrobject[indexOut].Formula;
									ycrList.Length = ycrobject[indexOut].Length;
									ycrList.Precision = ycrobject[indexOut].Precision;
									ycrList.LowerLimit = ycrobject[indexOut].LowerLimit;
									ycrList.UpperLimit = ycrobject[indexOut].UpperLimit;
									ycrList.DefaultValue = ycrobject[indexOut].DefaultValue;
									ycrList.YCRSet = ycrobject[indexOut].YCRSet;
									ycrList.ProcessStep = ycrobject[indexOut].ProcessStep;
	
							var newpdsobjectObject    	= new ycrAttributeObject(ycrList);
								newpdsobjectObject.$save();
								
							}
								}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "YCRQC":
				{
					//viewFilterData = keyData.DcsName;
										currentoEntity = EntityObject.$find({YcrName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({YcrName:prevData});
						 if(oEntity !== null) {
							oEntity.YcrName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var ycrobject = ycrQCAttributeObject.$findAll({YcrName:prevData});
							if(ycrobject!=null)
							{
								for (var indexOut = 0; indexOut < ycrobject.length; indexOut++) {
									var ycrList={};
									
									 									
									ycrList.YcrName = keyData;
									ycrList.AttributeName = ycrobject[indexOut].AttributeName;
									ycrList.AttributeType = ycrobject[indexOut].AttributeType;
									ycrList.IsCalculatedValue = ycrobject[indexOut].IsCalculatedValue;
									ycrList.Formula = ycrobject[indexOut].Formula;
									ycrList.Length = ycrobject[indexOut].Length;
									ycrList.Precision = ycrobject[indexOut].Precision;
									ycrList.LowerLimit = ycrobject[indexOut].LowerLimit;
									ycrList.UpperLimit = ycrobject[indexOut].UpperLimit;
									ycrList.DefaultValue = ycrobject[indexOut].DefaultValue;
									ycrList.YCRSet = ycrobject[indexOut].YCRSet;
									ycrList.ProcessStep = ycrobject[indexOut].ProcessStep;
	
							var newpdsobjectObject    	= new ycrQCAttributeObject(ycrList);
								newpdsobjectObject.$save();
								
							}
								}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				
				
				
				case "Email":
				{
					//viewFilterData = keyData.EmailName;
					
					currentoEntity = EntityObject.$find({EmailName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({EmailName:prevData});
						 if(oEntity !== null) {
							oEntity.EmailName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}case "Equipment":
				{
					//viewFilterData = keyData.EquipmentName;
					
					currentoEntity = EntityObject.$find({EquipmentName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({EquipmentName:prevData});
						 if(oEntity !== null) {
							oEntity.EquipmentName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				case "Formula":
				{
		
					
					currentoEntity = EntityObject.$find({FormulaName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({FormulaName:prevData});
						 if(oEntity !== null) {
							oEntity.FormulaName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				case "Shift":
				{
					
					currentoEntity = EntityObject.$find({ShiftName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({ShiftName:prevData});
						 if(oEntity !== null) {
							oEntity.ShiftName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				case "Bmr":
				{
					
					
					currentoEntity = EntityObject.$find({BmrName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({BmrName:prevData});
						 if(oEntity !== null) {
							oEntity.BmrName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				case "BmrItem":
				{
					
					
					currentoEntity = EntityObject.$find({BmrItemName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({BmrItemName:prevData});
						 if(oEntity !== null) {
							oEntity.BmrItemName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				
				case "EProcedure":
				{
					//viewFilterData = keyData.EProcedureName;
					
					currentoEntity = EntityObject.$find({EProcedureName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({EProcedureName:prevData});
						 if(oEntity !== null) {
							oEntity.EProcedureName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
						break;
				}
				
				
				case "Factory":
				{
					//viewFilterData = keyData.FactoryName;
					
					currentoEntity = EntityObject.$find({FactoryName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({FactoryName:prevData});
						 if(oEntity !== null) {
							oEntity.FactoryName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "Groups":
				{
					//viewFilterData = keyData.GroupName;
					
					currentoEntity = EntityObject.$find({GroupName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({GroupName:prevData});
						 if(oEntity !== null) {
							oEntity.GroupName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Industry":
				{
					//viewFilterData = keyData.GroupName;
					
					currentoEntity = EntityObject.$find({IndustryName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({IndustryName:prevData});
						 if(oEntity !== null) {
							oEntity.IndustryName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Label":
				{
					//viewFilterData = keyData.GroupName;
					
					currentoEntity = EntityObject.$find({LabelName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({LabelName:prevData});
						 if(oEntity !== null) {
							oEntity.LabelName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Operation":
				{
					//viewFilterData = keyData.OperationName;
					
					currentoEntity = EntityObject.$find({OperationName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({OperationName:prevData});
						 if(oEntity !== null) {
							oEntity.OperationName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "OperationQC":
				{
					//viewFilterData = keyData.OperationName;
					
					currentoEntity = EntityObject.$find({OperationName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({OperationName:prevData});
						 if(oEntity !== null) {
							oEntity.OperationName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "PageDetails":
				{
					//viewFilterData = keyData.PageDetailsName;
					
					currentoEntity = EntityObject.$find({PageDetailsName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PageDetailsName:prevData});
						 if(oEntity !== null) {
							oEntity.PageDetailsName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "Part":
				{
					//viewFilterData = keyData.PartName;
					
					var partValue 	  = keyData.split("__");
					var partValuePrev = prevData.split("__");
					currentoEntity 	  = EntityObject.$find({PartName:partValue[0],PartRevision:parseInt(partValue[1])});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PartName:partValuePrev[0],PartRevision:parseInt(partValuePrev[1])});
						 if(oEntity !== null) {
							oEntity.PartName      = partValue[0];
							oEntity.PartRevision  = parseInt(partValue[1]);
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Prefix":
				{
					//viewFilterData = keyData.PrivilegesName;
					
					currentoEntity = EntityObject.$find({PrefixName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PrefixName:prevData});
						 if(oEntity !== null) {
							oEntity.PrefixName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Privileges":
				{
					//viewFilterData = keyData.PrivilegesName;
					
					currentoEntity = EntityObject.$find({PrivilegesName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({PrivilegesName:prevData});
						 if(oEntity !== null) {
							oEntity.PrivilegesName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "ProductionLine":
				{
					//viewFilterData = keyData.ProductionLineName;
					
					currentoEntity = EntityObject.$find({ProductionLineName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({ProductionLineName:prevData});
						 if(oEntity !== null) {
							oEntity.ProductionLineName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "ReasonCodes":
				{
					//viewFilterData = keyData.ReasonCodesName;
					
					currentoEntity = EntityObject.$find({ReasonCodesName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({ReasonCodesName:prevData});
						 if(oEntity !== null) {
							oEntity.ReasonCodesName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Roles":
				{
					//viewFilterData = keyData.RolesName;
					
					currentoEntity = EntityObject.$find({RolesName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({RolesName:prevData});
						 if(oEntity !== null) {
							oEntity.RolesName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "Rule":
				{
					//viewFilterData = keyData.RuleName;
					
					currentoEntity = EntityObject.$find({RuleName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({RuleName:prevData});
						 if(oEntity !== null) {
							oEntity.RuleName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "WorkCenter":
				{
					//viewFilterData = keyData.WorkCenterName;
					
					currentoEntity = EntityObject.$find({WorkCenterName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({WorkCenterName:prevData});
						 if(oEntity !== null) {
							oEntity.WorkCenterName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }	
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				case "Workflow":
				{
					//viewFilterData = keyData.WorkflowName;
					currentoEntity = EntityObject.$find({WorkflowName:keyData});
					
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({WorkflowName:prevData});
						 if(oEntity !== null) {
							oEntity.WorkflowName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
								    newentity.AttributeSetColumn 	= newattributSetObject;
							   
							   
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Workflow Object Created Successfully==>"+keyData));
							
			//////------Workflow Details Save As code Starting-------/////////				
				var sEntityName1="WorkflowDetails";				
			var EntityObject1 = XSDS.$importEntity(schemaName, cdsName
					+ sEntityName1, {}, {
				$schemaName : schemaName
			});
	    	var	currentoEntity1 = EntityObject1.$find({WorkflowName:keyData});
					
					if(currentoEntity1===null)
					{		
			
				if (sEntityName1 !== undefined && sEntityName1 !== null
				&& sEntityName1 !== "") {
		
			
			if (EntityObject1 !== undefined && EntityObject1!== null) {
			  
			     var  oEntity2 	   = EntityObject1.$findAll ({WorkflowName:prevData});
			  var tp=[],sp=[];
			 for(var i=0;i<oEntity2.length;i++){
			  
			   	    var  oEntity1 	   = EntityObject1.$get({WorkflowName:prevData,TargetOperationName:oEntity2[i].TargetOperationName,SourceOperationName :oEntity2[i].SourceOperationName});
						 if(oEntity1 !== null) {
							oEntity1.WorkflowName        = keyData;
							oEntity1.TargetOperationName =oEntity2[i].TargetOperationName;
        		            oEntity1.SourceOperationName =oEntity2[i].SourceOperationName;
        		           
							var newentity1         =  new EntityObject1(oEntity1);
						
							newentity1.$save();
						
			}}
				/*$.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(" Workflow Details Object Created Successfully"+tp+sp));	
				*/
			}	
					
						}}else{
						    
						    /*	$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Workflow Details already exist"));
						    */
						} 
					
					
			/////----WorkflowStep Save As code --------//////			     
						     
						var sEntityName2="WorkflowStep";				
			var EntityObject2= XSDS.$importEntity(schemaName,cdsName+sEntityName2,{
			WorkflowId : {
				$key : "\""+schemaName+"\".\""+schemaName+".sequence::workflowStepId\""
			}
		});
			var	currentoEntity3= EntityObject2.$find({WorkflowNameParam:{WorkflowName:keyData}});
					
					if(currentoEntity3===null)
					{		
			
					
						var condition = [{
								ColumnName : "WorkflowNameParam.WorkflowName",
								Value : prevData}];
					var	projection = {WorkflowId:true,SourceName:true,WorkflowNameParam:{WorkflowName:true},RightMiddleReason:true,
								TopCenterReason:true};
						if (EntityObject2 !== undefined && EntityObject2 !== null) {
							var oEntityQuery = EntityObject2.$query();
			
							if (condition !== undefined && condition !== null) {
								var conObj = null;
								var flag = true;
								for ( var cond in condition) {
									if (condition[cond].ConType === "like")
										if (conObj === null) {
											conObj = EntityObject2.$field(
													condition[cond].ColumnName).$like(
													condition[cond].Value);
										} else {
											conObj = conObj.$and(EntityObject2.$field(
													condition[cond].ColumnName).$like(
													condition[cond].Value));
										}
									else {
										if (flag) {

											if (condition[cond].Value instanceof Array) {
												conObj = iterateArray(conObj,
														condition[cond]);

											} else {
												conObj = EntityObject2.$field(
														condition[cond].ColumnName).$eq(
														condition[cond].Value);

											}
											flag = false;
										}

										else if (condition[cond].ConType === "or") {
											if (condition[cond].Value instanceof Array) {
												conObj = iterateArray(conObj,
														condition[cond]);

											} else {
												conObj = conObj.$or(EntityObject2.$field(
														condition[cond].ColumnName).$eq(
														condition[cond].Value));
											}
										} else {
											if (condition[cond].Value instanceof Array) {
												conObj = iterateArray(conObj,
														condition[cond]);

											} else {
												conObj = conObj.$and(EntityObject2.$field(
														condition[cond].ColumnName).$eq(
														condition[cond].Value));
											}
										}

									}
								}

								oEntityQuery = oEntityQuery.$where(conObj);
							}
							if (projection !== undefined && projection !== null) {
							
								oEntityQuery = oEntityQuery.$project(projection);
							}
								var oEntity = oEntityQuery.$execute();
								
								
								
								
								var workflowStepData={};
								for(var i=0;i<oEntity.length;i++){
									
									workflowStepData.SourceName=oEntity[i].SourceName;
								
									workflowStepData.RightMiddleReason=oEntity[i].RightMiddleReason;
									workflowStepData.TopCenterReason=oEntity[i].TopCenterReason;
									var Object1        =  new EntityObject2(workflowStepData);
									Object1.WorkflowNameParam= EntityObject.$get({WorkflowName:keyData});
									Object1.$save();	
									
								}
								
							//	$.response.setBody(JSON.stringify(" WorkflowStep Object Created Successfully"+Object1));
					
						
						}
			
		
			
						}else{
						   /* 
						    	$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("WorkflowStep Details already exist"+currentoEntity3));
						    */
						}     
					 
						
						     
						 }else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
			/*	case "WorkflowDetails":
				{
					break;
			}
				case "WorkflowStep":
				{
					
				}*/
		
				case "WorkInstruction":
				{
					//viewFilterData = keyData.WorkInstructionName;
					currentoEntity = EntityObject.$find({WorkInstructionName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({WorkInstructionName:prevData});
						 if(oEntity !== null) {
							oEntity.WorkInstructionName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    }
							    else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "UOM":
				{
					//viewFilterData = keyData.PageDetailsName;
					
					currentoEntity = EntityObject.$find({UOMName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({UOMName:prevData});
						 if(oEntity !== null) {
							oEntity.UOMName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}case "Specification":
				{
										
					currentoEntity = EntityObject.$find({SpecificationName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({SpecificationName:prevData});
						 if(oEntity !== null) {
							oEntity.SpecificationName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				
				case "SamplingPlan":
				{
										
					currentoEntity = EntityObject.$find({SamplingPlanName:keyData});
					if(currentoEntity===null)
					{
					     oEntity 	   = EntityObject.$find({SamplingPlanName:prevData});
						 if(oEntity !== null) {
							oEntity.SamplingPlanName        = keyData;
							var newentity         = new EntityObject(oEntity);
							var attributSetObject = AttributeSetObject.$find({EntityName:sEntityName,EntityKey:prevData});
							if(attributSetObject!=null)
							{
								var newattributSetObject = AttributeSetObject.$get({EntityName:sEntityName,EntityKey:keyData});
							    if(newattributSetObject!=null)
							    {
							    	newattributSetObject.$discard();	
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    } else
							    {
							    	attributSetObject.EntityKey     = keyData;
							    	attributSetObject.EntityName    = sEntityName;
									var newattributSetObject        = new AttributeSetObject(attributSetObject);
									newattributSetObject.$save();
									newentity.AttributeSetColumn 	= newattributSetObject;
							    	
							    }
							    	
							}
							var oModelTran=logModelTransaction("SAVEAS","OBJECTCREATEDFROM"+keyData,"",sEntityName,keyData,sessionUser);
							newentity.ModelTransactions  = oModelTran;
							newentity.$save();
							
							$.response.status = $.net.http.CREATED;
							$.response.setBody(JSON.stringify("Object Created Successfully"));
						} else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Not Exist"));
		
						}
					}
					 else {
							$.response.status = $.net.http.BAD_REQUEST;
							$.response.setBody(JSON.stringify("Entity Value Already Exist"));
					}
					break;
				}
				
				default:
					break;
				
				}
			
			
			
			
			} else {
				$.response.status = $.net.http.BAD_REQUEST;
				$.response.setBody("Invalid Entity Name");
			}
		} else {
			$.response.status = $.net.http.BAD_REQUEST;
			$.response.setBody("Entity Name is null or empty");
		}
	} else {
		$.response.status = $.net.http.BAD_REQUEST;
		$.response.setBody("JSON Input format error or invalid input parameter ");
	}

} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally
{
	
}

