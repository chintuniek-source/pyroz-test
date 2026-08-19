import { FC } from 'react';
import Container from '../components/container';

export interface PyrozShowProps {}

const PyrozShow: FC<PyrozShowProps> = (props) => {
    return (
        <div className="bg-surface-1 py-20">
            <Container>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="w-full h-[200px] rounded-full bg-gray-500" />
                            <div>THE PYROZ SHOW</div>
                        </div>
                        <p className="mt-8">
                            Ad nostrud amet dolor in enim non mollit culpa pariatur. Officia magna ut aute laboris
                            pariatur. Sit ex anim incididunt amet aliqua sit. Non pariatur ut excepteur sint ea do
                            cupidatat esse. Aliquip esse et excepteur nostrud aliqua. Magna adipisicing dolor sunt id
                            laboris Lorem cillum duis voluptate nisi officia.
                        </p>
                        <div className="mt-8 flex items-center gap-8">
                            <div className="">
                                <h4 className="text-4xl font-bold">50+</h4>
                                <p>PODCASTS</p>
                            </div>
                            <div className="">
                                <h4 className="text-4xl font-bold">50+</h4>
                                <p>PODCASTS</p>
                            </div>
                        </div>
                    </div>
                    <div>2</div>
                </div>
            </Container>
        </div>
    );
};

export default PyrozShow;
