import { useEffect, useState } from "react";
import { Stage, Layer, Image as KonvaImage, Rect, Group } from "react-konva";
import { bottle, bottle as bottleList } from "../../constants/Bottle";
import { capsule as capsuleList } from "../../constants/capsule";

interface IProps {
  design: {
    type: string;
    color: string;
    capsule: string | null;
    capsuleColor: string;
    label: string;
  };
  stageRef: any;
}

function CanvasStages({ design, stageRef }: IProps) {
  const [bottleImage, setBottleImage] = useState<HTMLImageElement | null>(null);
  const [capsuleImage, setCapsuleImage] = useState<HTMLImageElement | null>(
    null
  );
  const [labelImage, setLabelImage] = useState<HTMLImageElement | null>(null);
  const [bottleDimension, setBottleDimension] = useState({
    width: 0,
    height: 0,
  });
  const [bottlePos, setBottlePos] = useState({ x: 200, y: 50 });

  const bottleX = 200;
  const bottleY = 50;

  // Load bottle image based on design.type
  useEffect(() => {
    if (!design.type) return;

    const bottleData = bottleList.find(
      (b) => b.type.toLowerCase() === design.type.toLowerCase()
    );
    if (!bottleData) return;

    const img = new Image();
    img.src = bottleData.image;
    img.onload = () => setBottleImage(img);
  }, [design.type]);

  // Load capsule image based on design.capsule
  useEffect(() => {
    if (!design.capsule) return;

    const capsuleData = capsuleList[design.type]?.find(
      (c) => c.previewImage.toLowerCase() === design.capsule?.toLowerCase()
    );

    if (!capsuleData) return;

    const img = new Image();
    img.src = capsuleData.previewImage;
    img.onload = () => setCapsuleImage(img);
  }, [design.type, design.capsule]);

  // Load label image based on design.capsule
  useEffect(() => {
    if (!design.label) return;
    const img = new Image();
    img.src = design.label;
    img.onload = () => setLabelImage(img);
  }, [design.label]);

  // Set bottle dimensions
  useEffect(() => {
    if (bottleImage) {
      // we use scale to find actual width and height of the bottle according to the container..
      const scale = 0.1; // scale bottle to fit canvas
      setBottleDimension({
        width: bottleImage.width * scale,
        height: bottleImage.height * scale,
      });
    }
  }, [bottleImage]);

  // Capsule calculations
  let capsuleWidth = 0;
  let capsuleHeight = 0;
  let capsuleX = 0;
  let capsuleY = 0;

  if (bottleImage && capsuleImage && bottleDimension.width > 0) {
    //  Capsule width = 90% of bottle width 200 * 0.92 = 184px
    capsuleWidth = bottleDimension.width * 0.92;
    //  Maintain capsule aspect ratio 184/capWidth now we have capsule ratio
    const capsuleScale = capsuleWidth / capsuleImage.width;
    // // capsuleHeight find using capImage height and multiply with capsule ratio
    capsuleHeight = capsuleImage.height * capsuleScale;
    // //  Center capsule horizontally on bottle
    capsuleX = bottlePos.x + (bottleDimension.width - capsuleWidth) / 2;
    // //  Place capsule on top of bottle (perfect alignment)
    capsuleY = bottlePos.y - capsuleHeight * 0.01;
    // -0.2 makes capsule overlap slightly over bottle mouth
  }

  // label calculations
  let labelWidth = 0;
  let labelHeight = 0;
  let labelX = 0;
  let labelY = 0;
  if (bottleImage && labelImage && bottleDimension.width > 0) {
    const bottleData = bottle.find((val) => val.type === design.type);
    const area = bottleData?.labelArea;
    // Find label width
    labelWidth = bottleDimension.width * area.width;
    // labelImage height multiply with ratio to find labelHeight
    const ratio = labelWidth / labelImage.width;
    labelHeight = labelImage.height * ratio;
    // find label position
    labelX = bottlePos.x + bottleDimension.width * area.x;
    labelY = bottlePos.y + bottleDimension.height * area.y;
  }

  // Handle zoom in/zoom out
  const [, setScale] = useState(1);

  const handleZoom = (zoomFactor: number) => {
    const stage = stageRef.current;
    // This line find the current zoom of the bottle
    const oldScale = stage?.scaleX();
    // calculate new scale
    const newScale = (oldScale || 1) * zoomFactor;
    // apply new scale on stage container
    stage?.scale({ x: newScale, y: newScale });
    // Redraw or update the stage forcefully
    stage?.batchDraw();
    // This state is used only calculate new scale
    setScale(newScale);
  };

  return (
    <>
      <div className="min-h-[80vh] w-full flex flex-col items-center justify-center border mx-auto bg-white rounded-2xl shadow-lg border-gray-300">
        <Stage width={500} height={500} ref={stageRef}>
          <Layer>
            {bottleImage && (
              <Group
              x={bottleX}
              y={bottleY}
              draggable
              onDragMove={(e)=>{
                setBottlePos({
                  x: e.target.x(),
                  y: e.target.y()
                });
              }}
              >
                <KonvaImage
                  image={bottleImage}
                  width={bottleDimension.width}
                  height={bottleDimension.height}
                />
                {/* bottle color part */}
                {design.color && design.color !== "transparent" && (
                 <>
                   <Rect
                    width={bottleDimension.width}
                    height={bottleDimension.height}
                    fill={design.color}
                    opacity={0.8}
                    globalCompositeOperation="multiply"
                  />
                  <KonvaImage 
                    image={bottleImage}
                    width={bottleDimension.width}
                    height={bottleDimension.height}
                    globalCompositeOperation="destination-in"
                  />
                 </>
                )}

              </Group>
            )}
          </Layer>
          
          <Layer>
            {capsuleImage && (
              <>
                <KonvaImage
                  image={capsuleImage}
                  x={capsuleX}
                  y={capsuleY}
                  width={capsuleWidth}
                  height={capsuleHeight}
                  // draggable
                />

                {capsuleImage && design?.capsuleColor && (
                  <Rect
                    x={capsuleX}
                    y={capsuleY}
                    width={capsuleWidth}
                    height={capsuleHeight}
                    fill={design.capsuleColor}
                    opacity={0.8}
                    globalCompositeOperation="source-atop"
                  />
                )}
              </>
            )}
          </Layer>
          <Layer>
            {labelImage && (
              <KonvaImage
                image={labelImage}
                x={labelX}
                y={labelY}
                width={labelWidth}
                height={labelHeight}
              />
            )}
          </Layer>
        </Stage>
        {/* Buttons for increment or decrement */}
        <div className="w-125 h-10 flex items-center justify-center mb-10">
          <button
            className="px-5 py-2 bg-black text-xl text-white font-medium rounded-lg cursor-pointer"
            onClick={() => handleZoom(0.9)}
          >
            -
          </button>
          <button
            className="px-5 py-2 ml-10 bg-black text-xl text-white font-medium rounded-lg cursor-pointer"
            onClick={() => handleZoom(1.1)}
          >
            +
          </button>
        </div>
      </div>
    </>
  );
}

export default CanvasStages;
