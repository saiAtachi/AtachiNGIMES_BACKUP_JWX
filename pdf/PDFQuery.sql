
--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_WOHistory','WorkOdrHis_Query','SELECT "OrderNumber","PartName","PartRevision","Originator","Approver","CreationTime","ModifiedTime","Status","CurrentOperationName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.WorkOrderApprovalHistory"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_FWandDisp','FinishedWeigDis_Query','SELECT "BatchNo","RecommendedWeight","NetWeight","GrossWeight","TareWeight",a."EquipmentName","Status",b."EmployeeName","Gain","Loss" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.FinishedWeighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_MeterialSumm','MeterialSum_Query','SELECT b."PartName","BatchNo","ReceivingBatchNumber","IngredientName","RecommendedWeight","ActualWeight","GrossWeight","TareWeight",a."EquipmentName","Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."PartKey.PartName"=b."PartName"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_EMLog','EqupmtMntcLog_Query','SELECT "EquipmentLogId","EquipmentActivity","EquipmentObj","EquipmentId","BomName","ReasonCodeObj","Status","Calibrated","MaintenanceStartTime","MaintenanceEndTime","Duration","Shift","Comments","EquipmentCheckedBy","ApplicationUserObj" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.EquipmentMaintenanceLog"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_RMRIssued','RMResvissd_Query','SELECT "PlanOrder",c."BomName",d."PartName","IngredientName","RecommendedWeight","GrossWeight","TareWeight","ActualWeight",a."EquipmentName","Status",b."EmployeeName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Bom" as c on a."BomKey.BomName"=c."BomName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as d on a."PartKey.PartName"=d."PartName"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PMRIssued','PMResvissd_Query','SELECT "PlanOrder",c."PbomName",d."PackingMaterialName","RecommendedWeight","GrossWeight","TareWeight","ActualWeight","Status",b."EmployeeName" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackWeighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Pbom" as c on a."PbomKey.PbomName"=c."PbomName" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackingMaterial" as d on a."PartKey.PackingMaterialName"=d."PackingMaterialName"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_WeiandDisp','WeighandDispc_Query','SELECT "BatchNo",c."BomName",d."PartName","IngredientName","RecommendedWeight","GrossWeight","TareWeight","ActualWeight",a."EquipmentName","Status",b."EmployeeName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Bom" as c on a."BomKey.BomName"=c."BomName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as d on a."PartKey.PartName"=d."PartName"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_FinishedHisry','FinishedHis_Query','SELECT "BatchNumber","ProductName","Quantity","ApprovedQuantity","RejectedQuantity","ConsumedQuantity","TotalQuantity","ProductStatus","Price","CreatedBy","ApprovedBy","CustomerOrderDate","DeliveryDate"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.FinishedGoodStore"',1,1);


--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_BMR','BMRLotHis_Query','SELECT "CreationTime",b."EquipmentName",b."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",b."EmployeeId" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as b on a."Transactions.TransactionId"=b."TransactionId"',1,1);


--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_BMR','BMRWeigHis_Query','SELECT "BatchNo",b."BomName",c."PartName",c."PartDescription",c."UOM",c."ExpirationDate","IngredientName","RecommendedWeight","ActualWeight","EquipmentName","ReceivingBatchNumber","Status" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Bom" as b on a."BomKey.BomName"=b."BomName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as c on a."PartKey.PartName"=c."PartName"',1,2);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_BMR','BMRLotSlznHis_Query','SELECT b."UnitNumber","ProcessedAs","CreationTime",c."EquipmentName",c."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",c."EmployeeId" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"',1,3);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_BMR','BMRLotSplit_Query','SELECT b."UnitNumber","ChildLotNumber","ChildSequence","SplitLevel","MergedWithParent","LotQuantity","Ancestor","SplitAtOperation","MergedAtOperation","EqualSplit" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotContents" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"',1,4);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_BMR','BMRLosGain_Query','SELECT "LotNumber",a."OperationName","UserName",b."ContextId","Loss","Gain","ReasonCodeName","AdjustmentDate","CurrentQuantity","OriginalQuantity" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotLossGain" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextKey.ContextId"=b."ContextId"',1,5);


--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PlanHis','PlanOrdrHis_Query','SELECT "OrderNumber","PartName","PartRevision",b."PlanOrderNumber",b."Description",b."Shift",c."FactoryName",d."CustomerName","Originator","Approver","CreationTime","ModifiedTime",a."Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.WorkOrderApprovalStatus" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder" as b on a."PlannedOrderNumber.PlanOrderNumber"=b."PlanOrderNumber" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Factory" as c on b."FactoryKey.FactoryName"=c."FactoryName" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Customer" as d on b."CustomerKey.CustomerName"=d."CustomerName"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PlanHis','PlanHisMtrlIssSumm_Query','SELECT b."PartName","BatchNo","ReceivingBatchNumber","PlanOrder","IngredientName","RecommendedWeight","ActualWeight","GrossWeight","TareWeight","EquipmentName","Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."PartKey.PartName"=b."PartName"',1,2);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PlanHis','PlanHisPacMtrlIssSumm_Query','SELECT b."PackingMaterialName","BatchNo","ReceivingBatchNumber","PlanOrder","RecommendedWeight","ActualWeight","GrossWeight","TareWeight","EquipmentName","Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackWeighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackingMaterial" as b on a."PartKey.PackingMaterialName"=b."PackingMaterialName"',1,3);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PlanHis','PlanHisLotHis_Query','SELECT b."UnitNumber","CreationTime",c."EquipmentName",c."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",c."EmployeeId" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"',1,4);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PlanHis','PlanHisSFGLotHis_Query','SELECT b."UnitNumber","CreationTime",c."EquipmentName",c."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",c."EmployeeId" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"',1,5);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_PlanHis','PlanHisConsumSumm_Query','SELECT "PartSerial",b."PartName",c."BomItemName","ConsumedQty",a."PlannedQty","ConsumptionStartTime",d."WorkflowName","Operation","Comments","UserName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConsumptionRecord" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."ConsumedPart.PartName"=b."PartName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.BomItem" as c on a."BomItemKey.BomItemName"=c."BomItemName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" as d on a."WorkflowKey.WorkflowName"=d."WorkflowName"',1,6);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRUnitHis_Query','SELECT "CreationTime",b."EquipmentName",b."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",b."EmployeeId","ESignature" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as b on a."Transactions.TransactionId"=b."TransactionId"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRCheklist_Query','SELECT "CheckListItemName","CheckListItemValue"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.CheckListData"',1,2);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRConsumpion_Query','SELECT b."PartName",c."BomItemName","ConsumedQty",a."PlannedQty","ConsumptionStartTime","ConsumptionEndTime",d."WorkflowName","Comments" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConsumptionRecord" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."ConsumedPart.PartName"=b."PartName" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.BomItem" as c on a."BomItemKey.BomItemName"=c."BomItemName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" as d on a."WorkflowKey.WorkflowName"=d."WorkflowName"',1,3);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRComments_Query','SELECT b."EmployeeName","Comment","CreationTime","CollectedAt" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Comments" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextObj.ContextId"=b."ContextId"',1,4);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRDefect_Query','SELECT b."EmployeeName","DefectCode",c."CreationTime",c."CurrentOperationName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DefectLog" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."DefectContext.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as c on a."UnitHistoryObj.UnitHistoryKey"=c."UnitHistoryKey"',1,5);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRScrap_Query','SELECT "ScrapUser","ScrapQty","ScrapTime","ScrapReasonCode"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitScrapLog"',1,6);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRHold_Query','SELECT "HoldUser","HoldQty","HoldTime","HoldReasonCode","ReleaseUser","ReleaseQty","ReleaseTime","ReleaseReasonCode"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHoldReleaseLog"',1,7);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eBMR','eBMRNcr_Query','SELECT d."DcsName","OpenedAt",b."EmployeeName","NotifiedTo","Notification","NotificationSent","ClosedAt",c."EmployeeName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.NCRLog" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."OpenedContextObj.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as c on a."ClosedContextObj.ContextId"=c."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DataCollectionSet" as d on a."DCSObj.DcsName"=d."DcsName"',1,8);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRUnitHis_Query','SELECT "CreationTime",b."EquipmentName",b."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",b."EmployeeId","ESignature" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as b on a."Transactions.TransactionId"=b."TransactionId"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRCheklist_Query','SELECT "CheckListItemName","CheckListItemValue"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.CheckListData"',1,2);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRConsumpion_Query','SELECT "PartSerial",b."PartName",c."BomItemName","ConsumedQty",a."PlannedQty","ConsumptionStartTime",d."WorkflowName","Operation","Comments","UserName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConsumptionRecord" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."ConsumedPart.PartName"=b."PartName" join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.BomItem" as c on a."BomItemKey.BomItemName"=c."BomItemName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" as d on a."WorkflowKey.WorkflowName"=d."WorkflowName"',1,3);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRComments_Query','SELECT b."EmployeeName","Comment","CreationTime","CollectedAt" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Comments" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextObj.ContextId"=b."ContextId"',1,4);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRDefect_Query','SELECT b."EmployeeName","DefectCode",c."CreationTime",c."CurrentOperationName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DefectLog" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."DefectContext.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as c on a."UnitHistoryObj.UnitHistoryKey"=c."UnitHistoryKey"',1,5);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRScrap_Query','SELECT "ScrapUser","ScrapQty","ScrapTime","ScrapReasonCode"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitScrapLog"',1,6);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRHold_Query','SELECT "HoldUser","HoldQty","HoldTime","HoldReasonCode","ReleaseUser","ReleaseQty","ReleaseTime","ReleaseReasonCode"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHoldReleaseLog"',1,7);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_eDHR','eDHRNcr_Query','SELECT d."DcsName","OpenedAt",b."EmployeeName","NotifiedTo","Notification","NotificationSent","ClosedAt",c."EmployeeName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.NCRLog" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."OpenedContextObj.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as c on a."ClosedContextObj.ContextId"=c."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DataCollectionSet" as d on a."DCSObj.DcsName"=d."DcsName"',1,8);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_WIP','WIP_Query','SELECT b."UnitNumber",e."OrderNumber",d."OrderItemNumber","Status",e."PlannedCompletionDate","CurrentOperationName","QtyCreated","QtyStarted","EmployeeId" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey" where "Status"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_MaterialMaster','MaterlMaster_Query','SELECT "PONumber","BatchNumber","PartNumber","PartRevision","QCStatus","UOM", "ActualQuantity","ReceivedQuantity","ApprovedQuantity","RejectedQuantity","ConsumedQuantity","TotalQuantity","LossQuantity","LossReason","Comment","SupplierName","TransporterName","ManufacturerName","RecievedDate","ManufacturedDate","ExpiryDate" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.MaterialMaster"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_LOTHisry','LOTHis_Query','SELECT "CreationTime","EquipmentName","ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted","EmployeeId","ESignature"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_LOTHisry','LOTSeHis_Query','SELECT b."UnitNumber","ProcessedAs","CreationTime","EquipmentName","ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted","EmployeeId"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey"',1,2);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_LOTHisry','LOTSplit_Query','SELECT b."UnitNumber","ChildLotNumber","ChildSequence","SplitLevel","SplitLevel","MergedWithParent","LotQuantity","Ancestor","SplitAtOperation","MergedAtOperation","EqualSplit"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotContents"as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"',1,3);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_LOTHisry','LotLossGain_Query','SELECT "LotNumber",a."OperationName","UserName",b."ContextId","Loss","Gain","ReasonCodeName","AdjustmentDate","CurrentQuantity","OriginalQuantity" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotLossGain" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextKey.ContextId" = b."ContextId"',1,4);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_MaterReservSumm','MeterCols_Query','SELECT "Product.PartName","Quantity"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder"',1,1);

--insert into"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery" ("FormName","QueryName","Query","Sequence","Position")
--values('Form_MaterReservSumm','MeterResevationCols_Query','SELECT "PlanOrderNumber","Product.PartName","SemiFinishedPart.PartName","Description","Quantity","ManufacturingDate","Shift","FactoryKey.FactoryName","CustomerKey.CustomerName","Status"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder"',1,2);




-- ************************************* Below Updated PDF Queries 14-02-2017 *********************************************




insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('PM Reserved and Issued','PM Reserved and Issued_Query','','SELECT "PlanOrder",c."PbomName",d."PackingMaterialName","RecommendedWeight","GrossWeight","TareWeight","ActualWeight","Status",
 b."EmployeeName" as "OperatorName"
 FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackWeighing" as a join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId" join
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Pbom" as c on a."PbomKey.PbomName"=c."PbomName" join 
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackingMaterial" as d on a."PartKey.PackingMaterialName"=d."PackingMaterialName" where
    "PlanOrder" =','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Material Master Storage','Material Master Storage_Query','','SELECT "PONumber","BatchNumber" as "ReceivingBatchNumber","PartNumber","PartRevision","QCStatus","UOM", 
"ActualQuantity","ReceivedQuantity","ApprovedQuantity","RejectedQuantity","ConsumedQuantity",
"TotalQuantity","LossQuantity","LossReason","Comment","SupplierName","TransporterName","ManufacturerName",
"RecievedDate","ManufacturedDate","ExpiryDate" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.MaterialMaster"
 Order by "ManufacturedDate" desc','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('RM Reserved and Issued','RM Reserved and Issued_Query','',' SELECT a."PlanOrder",
 c."BomName",
 d."PartName",
 a."ReceivingBatchNumber",
 a."IngredientName",
 a."RecommendedWeight",
 a."GrossWeight",
 a."TareWeight",
 a."ActualWeight",
 a."EquipmentName",
 a."Status",
 b."EmployeeName" 
 FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a
  join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b
   on a."ContextId.ContextId"=b."ContextId" join
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Bom" as c
     on a."BomKey.BomName"=c."BomName"
     join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as d
      on a."PartKey.PartName"=d."PartName"
       where "PlanOrder" =','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Equipment Maintenance Log','Equipment Maintenance Log_Query','','SELECT "EquipmentLogId","EquipmentActivity","EquipmentObj" as "EquipmentName","EquipmentId","BomName","ReasonCodeObj" as "ReasonCode",
"Status","Calibrated",
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("MaintenanceStartTimeUTC", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "MaintenanceStartTime",
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("MaintenanceEndTimeUTC", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "MaintenanceEndTime",
"Duration","Shift","Comments",
"EquipmentCheckedBy","ApplicationUserObj" as "UserName" FROM 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.EquipmentMaintenanceLog" order by "EquipmentLogId" asc','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Plan History','Plan Order History_Query','','SELECT "OrderNumber","PartName","PartRevision",b."PlanOrderNumber",
b."Description",b."Shift",c."FactoryName",d."CustomerName","Originator","Approver",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."ModifiedTime",(select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ModifiedTime",
a."Status" FROM 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.WorkOrderApprovalStatus" as a join
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder" as b
  on a."PlannedOrderNumber.PlanOrderNumber"=b."PlanOrderNumber" join
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Factory" as c on
    b."FactoryKey.FactoryName"=c."FactoryName" join 
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Customer" as d on
     b."CustomerKey.CustomerName"=d."CustomerName" where b."PlanOrderNumber" =','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Plan History','Material Issued Summary_Query','','SELECT b."PartName","BatchNo","ReceivingBatchNumber","PlanOrder","IngredientName","RecommendedWeight","ActualWeight","GrossWeight","TareWeight","EquipmentName","Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."PartKey.PartName"=b."PartName" where "PlanOrder" = ','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Plan History','Packing Material Issued Summary_Query','','SELECT b."PackingMaterialName","BatchNo","ReceivingBatchNumber","PlanOrder","RecommendedWeight","ActualWeight","GrossWeight",
 "TareWeight","Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackWeighing" as a join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PackingMaterial" as b on a."PartKey.PackingMaterialName"=b."PackingMaterialName" where
   "PlanOrder" = ','1','3','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Plan History','FG Lot History_Query','','SELECT b."UnitNumber" as "LotNumber",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
 c."EquipmentName",c."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",c."EmployeeId" as "OperatorName" FROM 
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join 
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey" join 
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId" join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey" join
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey" where e."OrderNumber" in (','1','4','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Plan History','SFG Lot History_Query','','SELECT b."UnitNumber" as "LotNumber",
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
c."EquipmentName",c."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",c."EmployeeId" as "OperatorName" FROM
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey" join 
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId" join
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey" join
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey" where e."OrderNumber" in (','1','5','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Plan History','Raw Material Consumption Summary_Query','','SELECT "PartSerial",b."PartName",c."BomItemName","ConsumedQty",a."PlannedQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ConsumptionStartTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ConsumptionTime",
d."WorkflowName","Operation","Comments","UserName" 	
 FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConsumptionRecord" as a 	 join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."ConsumedPart.PartName"=b."PartName"
  	 join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.BomItem" as c on
  	  a."BomItemKey.BomItemName"=c."BomItemName"	 join 
  	  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" as d on
  	   a."WorkflowKey.WorkflowName"=d."WorkflowName"	 join 
  	   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as e on a."UnitKey.UnitKey"=e."UnitKey"	 join
  	    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as f on
  	     e."OrderItemObj.OrderItemKey"=f."OrderItemKey"	 join 
  	     "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as i on 
  	     f."OrderKey.OrderKey"=i."OrderKey"	 join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder" as
  	      g on i."PlannedOrderNumber.PlanOrderNumber"=g."PlanOrderNumber" where g."PlanOrderNumber" =','1','6','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Finished Material Master Storage','Finished Material Master Storage_Query','','SELECT "BatchNumber","ProductName","Quantity" as "ProductQuantity","ApprovedQuantity","RejectedQuantity",
 "ConsumedQuantity","TotalQuantity","ProductStatus","Price","CreatedBy","ApprovedBy","CustomerOrderDate",
 "DeliveryDate"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.FinishedGoodStore" order by "CustomerOrderDate" desc','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Material Reservation Summary','Material Reservation_Query','','select "SemiFinishedPart.PartName" as "ProductPart" ,sum("Quantity")as "Quantity" from
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder" as a join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."SemiFinishedPart.PartName"=b."PartName" ','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Finished Weighing and Dispensing','Finished Weighing_Query','','SELECT "BatchNo","RecommendedWeight","NetWeight","GrossWeight","TareWeight",a."EquipmentName","Status",b."EmployeeName" as "OperatorName",
 "Gain","Loss" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.FinishedWeighing" as a join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId"','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Material Reservation Summary','Material Reservation Summary_Query','','SELECT "PlanOrderNumber","Product.PartName" as "ProductPart","SemiFinishedPart.PartName" as "SemiFinishedPart","Description","Quantity","ManufacturingDate",
 "Shift","FactoryKey.FactoryName" as "Factory","CustomerKey.CustomerName" as "Customer","Status" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PlanOrder" ','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Lot History Report','Lot History_Query','','SELECT 
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
 "EquipmentName","ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",
 "EmployeeId" as "EmployeeName" ,"ESignature"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"join
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey"join
     "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey" where "UnitNumber" =','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Lot History Report','Lot Serialization History_Query','','Select 	u."UnitNumber" as "LotNumber", rs."ProcessedAs",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (rs."CreationTime",(select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'') as
 "CreationTime",
 tr."EquipmentName", tr."ProductionLine",
		rs."Status", rs."CurrentOperationName", rs."QtyCreated", rs."QtyStarted", rs."QtyCompleted",
		tr."EmployeeId" as "EmployeeName"
   FROM
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as rs join
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as u 
    on rs."UnitKey.UnitKey"=u."UnitKey" join 
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as tr 
     on rs."Transactions.TransactionId" = tr."TransactionId"
     where rs."ProcessedAs"=','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Work Order History','Work Order History_Query','','SELECT "OrderNumber","PartName",
"PartRevision","Originator","Approver",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ModifiedTime",(select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ModifiedTime",
"Status","CurrentOperationName"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.WorkOrderApprovalHistory"','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Lot History Report','Lot Split_Query','','SELECT b."UnitNumber" as "LotNumber","ChildLotNumber","ChildSequence","SplitLevel","MergedWithParent","LotQuantity","Ancestor",
 "SplitAtOperation","MergedAtOperation","EqualSplit"FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotContents"as a
  join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey" where "Ancestor"=','1','3','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Lot History Report','LotLossGain_Query','','SELECT "LotNumber",a."OperationName","UserName",b."ContextId","Loss","Gain","ReasonCodeName",
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("AdjustmentDate", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "AdjustmentDate",
 "CurrentQuantity",
 "OriginalQuantity" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotLossGain" as a join 
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextKey.ContextId" = b."ContextId" where "LotNumber" in ( ','1','4','');
 
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHR UnitHistory_Query','','SELECT 
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
 b."EquipmentName",b."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted",
 "QtyCompleted",b."EmployeeId" as "OperatorName","ESignature" FROM
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join 
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as b on
   a."Transactions.TransactionId"=b."TransactionId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit"
    as c on a."UnitKey.UnitKey"=c."UnitKey" where "UnitNumber" =','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRCheklist_Query','','SELECT a."CheckListName", a."CheckListItemName",a."CheckListItemValue" as "CheckListStatus"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.CheckListData"
as a
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey"=b."UnitKey" 
where b."UnitNumber" =','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRConsumption_Query','','SELECT a."PartSerial",b."PartName",c."BomItemName","ConsumedQty",a."PlannedQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ConsumptionStartTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ConsumptionTime",
d."WorkflowName",
a."Operation",
"Comments",
a."UserName"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as e
join
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConsumptionRecord" as a on a."UnitKey.UnitKey"=e."UnitKey"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."ConsumedPart.PartName"=b."PartName" 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.BomItem" as c on a."BomItemKey.BomItemName"=c."BomItemName"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" as d on a."WorkflowKey.WorkflowName"=d."WorkflowName"
where e."UnitNumber" =','1','3','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRComments_Query','','SELECT b."EmployeeName","Comment",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
"CollectedAt" 
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as c
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Comments" as a 
on a."UnitKey.UnitKey"=c."UnitKey"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b 
on a."ContextObj.ContextId"=b."ContextId"
where c."UnitNumber" =','1','4','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRDefect_Query','','SELECT b."EmployeeName","DefectCode",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (c."CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
c."CurrentOperationName" 
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DefectLog" as a 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b 
on a."DefectContext.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" 
as c on a."UnitHistoryObj.UnitHistoryKey"=c."UnitHistoryKey"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as d
on c."UnitKey.UnitKey" = d."UnitKey"
where d."UnitNumber" =','1','5','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRScrap_Query','','SELECT a."ScrapUser",a."ScrapQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."ScrapTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ScrapTime",
a."ScrapReasonCode"FROM 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitScrapLog" as a 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b
on a."UnitKey.UnitKey" = b."UnitKey"
where b."UnitNumber" =','1','6','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRHold_Query','','SELECT a."HoldUser",a."HoldQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."HoldTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "HoldTime",
a."HoldReasonCode",a."ReleaseUser",a."ReleaseQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."ReleaseTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ReleaseTime",
a."ReleaseReasonCode"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHoldReleaseLog" as a 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b
on a."UnitKey.UnitKey" = b."UnitKey"
where b."UnitNumber" =','1','7','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eDHR','eDHRDeviationLog_Query','','SELECT  "t0"."SequenceId" AS "SequenceId", 
 "t0.UnitObj"."UnitNumber" AS "UnitNumber",
  "t0"."DataSource" AS "DataSource",
  "t0"."DataSourceName" AS "DataSourceName", 
  "t0"."LowerLimit" AS "LowerLimit", 
  "t0"."UpperLimit" AS "UpperLimit", 
  "t0"."Deviation" AS "Deviation", 
  "t0"."Comments" AS "Comments",
SUBSTR_BEFORE (TO_VARCHAR (UTCTOLOCAL ("t0"."OpenedAt", ''INDIA'') ) , ''.'')  AS "OpenedAt",
  "t0.OpenedContextObj"."EmployeeName" AS "OpenedBy",
SUBSTR_BEFORE (TO_VARCHAR (UTCTOLOCAL ("t0"."ClosedAt", ''INDIA'') ) , ''.'')  AS "ClosedAt" ,
 "t0.ClosedContextObj"."EmployeeName" AS "ClosedBy",
 "t0"."Status" AS "DeviationStatus"
 FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Deviation" "t0" 
 LEFT OUTER JOIN "AtachiNGIMES::CDSAtachiNGIMES.Unit" "t0.UnitObj" ON "t0"."UnitObj.UnitKey"="t0.UnitObj"."UnitKey" 
 LEFT OUTER JOIN "AtachiNGIMES::CDSAtachiNGIMES.Context" "t0.OpenedContextObj" ON "t0"."OpenedContextObj.ContextId"="t0.OpenedContextObj"."ContextId"
  LEFT OUTER JOIN "AtachiNGIMES::CDSAtachiNGIMES.Context" "t0.ClosedContextObj" ON
   "t0"."ClosedContextObj.ContextId"="t0.ClosedContextObj"."ContextId" WHERE "t0"."UnitObj.UnitKey"= ','1','9','');
 
 
 insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMR UnitHistory_Query','','SELECT 
 SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
 b."EquipmentName",b."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted",
 "QtyCompleted",b."EmployeeId" as "OperatorName","ESignature" FROM
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join 
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as b on
   a."Transactions.TransactionId"=b."TransactionId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit"
    as c on a."UnitKey.UnitKey"=c."UnitKey" where "UnitNumber" =','1','1','');
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMRCheklist_Query','','SELECT a."CheckListName", a."CheckListItemName",a."CheckListItemValue" as "CheckListStatus"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.CheckListData"
as a
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey"=b."UnitKey" 
where b."UnitNumber" =','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMRConsumption_Query','','SELECT a."PartSerial",b."PartName",c."BomItemName","ConsumedQty",a."PlannedQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ConsumptionStartTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ConsumptionStartTime",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("ConsumptionEndTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ConsumptionEndTime",
d."WorkflowName",
a."Operation",
"Comments",
a."UserName"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as e
join
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConsumptionRecord" as a on a."UnitKey.UnitKey"=e."UnitKey"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as b on a."ConsumedPart.PartName"=b."PartName" 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.BomItem" as c on a."BomItemKey.BomItemName"=c."BomItemName"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" as d on a."WorkflowKey.WorkflowName"=d."WorkflowName"
where e."UnitNumber" =','1','3','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMRComments_Query','','SELECT b."EmployeeName","Comment",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
"CollectedAt" 
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as c
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Comments" as a 
on a."UnitKey.UnitKey"=c."UnitKey"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b 
on a."ContextObj.ContextId"=b."ContextId"
where c."UnitNumber" =','1','4','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMRDefect_Query','','SELECT b."EmployeeName","DefectCode",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (c."CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
c."CurrentOperationName" 
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DefectLog" as a 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b 
on a."DefectContext.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" 
as c on a."UnitHistoryObj.UnitHistoryKey"=c."UnitHistoryKey"
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as d
on c."UnitKey.UnitKey" = d."UnitKey"
where d."UnitNumber" =','1','5','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMRScrap_Query','','SELECT a."ScrapUser",a."ScrapQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."ScrapTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ScrapTime",
a."ScrapReasonCode"FROM 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitScrapLog" as a 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b
on a."UnitKey.UnitKey" = b."UnitKey"
where b."UnitNumber" =','1','6','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMRHold_Query','','SELECT a."HoldUser",a."HoldQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."HoldTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "HoldTime",
a."HoldReasonCode",a."ReleaseUser",a."ReleaseQty",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (a."ReleaseTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "ReleaseTime",
a."ReleaseReasonCode"
FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHoldReleaseLog" as a 
join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b
on a."UnitKey.UnitKey" = b."UnitKey"
where b."UnitNumber" =','1','7','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('eBMR','eBMR DeviationLog_Query','','SELECT  "t0"."SequenceId" AS "SequenceId", 
 "t0.UnitObj"."UnitNumber" AS "UnitNumber",
  "t0"."DataSource" AS "DataSource",
  "t0"."DataSourceName" AS "DataSourceName", 
  "t0"."LowerLimit" AS "LowerLimit", 
  "t0"."UpperLimit" AS "UpperLimit", 
  "t0"."Deviation" AS "Deviation", 
  "t0"."Comments" AS "Comments",
SUBSTR_BEFORE (TO_VARCHAR (UTCTOLOCAL ("t0"."OpenedAt", ''INDIA'') ) , ''.'')  AS "OpenedAt",
  "t0.OpenedContextObj"."EmployeeName" AS "OpenedBy",
SUBSTR_BEFORE (TO_VARCHAR (UTCTOLOCAL ("t0"."ClosedAt", ''INDIA'') ) , ''.'')  AS "ClosedAt" ,
 "t0.ClosedContextObj"."EmployeeName" AS "ClosedBy",
 "t0"."Status" AS "DeviationStatus"
 FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Deviation" "t0" 
 LEFT OUTER JOIN "AtachiNGIMES::CDSAtachiNGIMES.Unit" "t0.UnitObj" ON "t0"."UnitObj.UnitKey"="t0.UnitObj"."UnitKey" 
 LEFT OUTER JOIN "AtachiNGIMES::CDSAtachiNGIMES.Context" "t0.OpenedContextObj" ON "t0"."OpenedContextObj.ContextId"="t0.OpenedContextObj"."ContextId"
  LEFT OUTER JOIN "AtachiNGIMES::CDSAtachiNGIMES.Context" "t0.ClosedContextObj" ON
   "t0"."ClosedContextObj.ContextId"="t0.ClosedContextObj"."ContextId" WHERE "t0"."UnitObj.UnitKey"= ','1','9','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Weighing and Dispensing','Weighing and Dispensing_Query','','SELECT "BatchNo",c."BomName",d."PartName","IngredientName","RecommendedWeight","GrossWeight","TareWeight","ActualWeight",a."EquipmentName","Status",b."EmployeeName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextId.ContextId"=b."ContextId"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Bom" as c on a."BomKey.BomName"=c."BomName"join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Part" as d on a."PartKey.PartName"=d."PartName"','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('Work In Progress','Work In Progress_Query','','SELECT b."UnitNumber",e."OrderNumber",d."OrderItemNumber","Status",e."PlannedCompletionDate",
 "CurrentOperationName","QtyCreated","QtyStarted","EmployeeId" as "OperatorName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus" as a
  join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId" join 
   "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as d on b."OrderItemObj.OrderItemKey"=d."OrderItemKey" join
    "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as e on d."OrderKey.OrderKey"=e."OrderKey"','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('MaterialSummary','MaterialSummary_Query','','SELECT "PartNumber","PONumber","BatchNumber" as "ReceivingBatchNumber","ActualQuantity","ReceivedQuantity" ,"TotalQuantity" as "AvailableQuantity",
 "RejectedQuantity","LossQuantity","SupplierName","TransporterName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.MaterialMaster" 
 where "PartNumber" like ','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('MaterialSummary','MaterialIssuedSummary_Query','','select 
"PartKey.PartName" as "Part Name",
"BatchNo" as "Batch Number",
"ReceivingBatchNumber",
"IngredientName",
"RecommendedWeight",
"ActualWeight",
"GrossWeight",
"TareWeight",
"EquipmentName",
"Status"
 from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" ','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('BMR','BMR LotHistory_Query','','SELECT 
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
c."EquipmentName",c."ProductionLine","Status","CurrentOperationName","QtyCreated","QtyStarted","QtyCompleted",
c."EmployeeId" as "EmployeeName","ESignature" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" as a join 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"','1','1','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('BMR','BMR Weighing History_Query','','select w."PartKey.PartName" as "PartName",
                w."BatchNo",
                w."ReceivingBatchNumber",
                w."PlanOrder",
                w."IngredientName",
                w."RecommendedWeight",
                w."ActualWeight",
                w."GrossWeight",
                w."TareWeight",
                w."EquipmentName",
                w."Status"
                
                 from 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as u join 
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.OrderItem" as oi on
u."OrderItemObj.OrderItemKey"=oi."OrderItemKey" join
"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Orders" as o on
 oi."OrderKey.OrderKey"=o."OrderKey" join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Weighing" as w on
  o."PlannedOrderNumber.PlanOrderNumber" = w."PlanOrder"','1','2','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('BMR','BMR Lot Serialization History_Query','','SELECT b."UnitNumber" as "LotNumber",
"ProcessedAs",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("CreationTime", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "CreationTime",
c."EquipmentName",c."ProductionLine","Status","CurrentOperationName",
"QtyCreated","QtyStarted","QtyCompleted",c."EmployeeId" as "EmployeeName" FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.RuntimeUnitStatus"
 as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" as b on a."UnitKey.UnitKey"=b."UnitKey"join
  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Transaction" as c on a."Transactions.TransactionId"=c."TransactionId"','1','3','');
 
 
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('BMR','BMRLotSplit_Query','','SELECT b."UnitNumber" as "LotNumber",
"ChildLotNumber","ChildSequence","SplitLevel","MergedWithParent","LotQuantity","Ancestor","SplitAtOperation","MergedAtOperation","EqualSplit"
 FROM "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotContents" as a join "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit"
  as b on a."UnitKey.UnitKey"=b."UnitKey"','1','4','');
 
 
 insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.PDFQuery"
 values('BMR','BMR LotLossGain_Query','','SELECT "LotNumber",a."OperationName","UserName",b."ContextId","Loss","Gain","ReasonCodeName",
SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL ("AdjustmentDate", (select "TimeZone" from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" where "ConfigurationStatus"=''TRUE''))),''.'')as "AdjustmentDate",
"CurrentQuantity","OriginalQuantity" FROM"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.LotLossGain" as a join
 "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Context" as b on a."ContextKey.ContextId"=b."ContextId"','1','5','');
 
 
